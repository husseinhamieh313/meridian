const bcrypt = require("bcryptjs");
const jwt    = require("jsonwebtoken");
const db     = require("../config/db");

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

// POST /api/auth/register
async function register(req, res) {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Name, email and password are required." });
  }

  const [existing] = await db.query("SELECT id FROM users WHERE email = ?", [email]);
  if (existing.length) {
    return res.status(409).json({ success: false, message: "Email already registered." });
  }

  const hash = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    "INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)",
    [name.trim(), email.toLowerCase().trim(), hash, phone || null]
  );

  const user = { id: result.insertId, name: name.trim(), email: email.toLowerCase().trim(), role: "user" };
  res.status(201).json({ success: true, token: signToken(user), user });
}

// POST /api/auth/login
async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  const [rows] = await db.query(
    "SELECT id, name, email, password, role FROM users WHERE email = ?",
    [email.toLowerCase().trim()]
  );
  if (!rows.length) {
    return res.status(401).json({ success: false, message: "Invalid credentials." });
  }

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ success: false, message: "Invalid credentials." });
  }

  const { password: _pw, ...safeUser } = user;
  res.json({ success: true, token: signToken(safeUser), user: safeUser });
}

// GET /api/auth/me  (protected)
async function me(req, res) {
  const [rows] = await db.query(
    "SELECT id, name, email, phone, avatar_url, role, created_at FROM users WHERE id = ?",
    [req.user.id]
  );
  if (!rows.length) return res.status(404).json({ success: false, message: "User not found." });
  res.json({ success: true, user: rows[0] });
}

// PUT /api/auth/me  (protected)
async function updateMe(req, res) {
  const { name, phone } = req.body;
  await db.query("UPDATE users SET name = ?, phone = ? WHERE id = ?", [
    name || req.user.name,
    phone || null,
    req.user.id,
  ]);
  res.json({ success: true, message: "Profile updated." });
}

module.exports = { register, login, me, updateMe };
