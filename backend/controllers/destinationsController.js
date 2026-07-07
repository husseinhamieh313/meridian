const db = require("../config/db");

// GET /api/destinations
async function getAll(req, res) {
  const { category, featured, search, limit = 50, offset = 0 } = req.query;

  let where = [];
  let params = [];

  if (category) {
    where.push("category = ?");
    params.push(category);
  }
  if (featured === "true") {
    where.push("is_featured = 1");
  }
  if (search) {
    where.push("(name LIKE ? OR country LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";
  const [rows] = await db.query(
    `SELECT * FROM destinations ${whereClause} ORDER BY is_featured DESC, rating DESC LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );
  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM destinations ${whereClause}`,
    params
  );

  res.json({ success: true, total, data: rows });
}

// GET /api/destinations/:id
async function getOne(req, res) {
  const [rows] = await db.query("SELECT * FROM destinations WHERE id = ?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ success: false, message: "Destination not found." });
  res.json({ success: true, data: rows[0] });
}

// POST /api/destinations  (admin)
async function create(req, res) {
  const { code, name, country, category, blurb, image_url, from_price, rating, is_featured } = req.body;
  const [result] = await db.query(
    "INSERT INTO destinations (code, name, country, category, blurb, image_url, from_price, rating, is_featured) VALUES (?,?,?,?,?,?,?,?,?)",
    [code, name, country, category, blurb, image_url, from_price || 0, rating || 0, is_featured ? 1 : 0]
  );
  res.status(201).json({ success: true, id: result.insertId });
}

// PUT /api/destinations/:id  (admin)
async function update(req, res) {
  const fields = ["name","country","category","blurb","image_url","from_price","rating","is_featured"];
  const updates = [];
  const params = [];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) {
      updates.push(`${f} = ?`);
      params.push(req.body[f]);
    }
  });
  if (!updates.length) return res.status(400).json({ success: false, message: "No fields to update." });
  params.push(req.params.id);
  await db.query(`UPDATE destinations SET ${updates.join(", ")} WHERE id = ?`, params);
  res.json({ success: true, message: "Destination updated." });
}

// DELETE /api/destinations/:id  (admin)
async function remove(req, res) {
  await db.query("DELETE FROM destinations WHERE id = ?", [req.params.id]);
  res.json({ success: true, message: "Destination deleted." });
}

module.exports = { getAll, getOne, create, update, remove };
