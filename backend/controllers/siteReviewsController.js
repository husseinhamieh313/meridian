const db = require("../config/db");

// GET /api/site-reviews  (public - approved only)
async function getAll(req, res) {
  const { limit = 20, offset = 0 } = req.query;
  const [rows] = await db.query(
    `SELECT r.id, r.name, r.location, r.rating, r.body, r.created_at
     FROM site_reviews r
     WHERE r.status = 'approved'
     ORDER BY r.created_at DESC
     LIMIT ? OFFSET ?`,
    [Number(limit), Number(offset)]
  );
  const [[{ total }]] = await db.query(
    "SELECT COUNT(*) AS total FROM site_reviews WHERE status = 'approved'"
  );
  res.json({ success: true, total, data: rows });
}

// POST /api/site-reviews  (public - anyone can submit)
async function create(req, res) {
  const { name, location, rating, body } = req.body;
  if (!name || !rating || !body) {
    return res.status(400).json({ success: false, message: "Name, rating and review are required." });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: "Rating must be between 1 and 5." });
  }
  if (body.trim().length < 10) {
    return res.status(400).json({ success: false, message: "Review must be at least 10 characters." });
  }
  await db.query(
    "INSERT INTO site_reviews (name, location, rating, body) VALUES (?, ?, ?, ?)",
    [name.trim(), location?.trim() || null, rating, body.trim()]
  );
  res.status(201).json({ success: true, message: "Review submitted. It will appear after approval." });
}

// GET /api/admin/site-reviews  (admin)
async function adminGetAll(req, res) {
  const { status = "pending", limit = 50 } = req.query;
  const [rows] = await db.query(
    "SELECT * FROM site_reviews WHERE status = ? ORDER BY created_at DESC LIMIT ?",
    [status, Number(limit)]
  );
  res.json({ success: true, data: rows });
}

// PUT /api/admin/site-reviews/:id  (admin)
async function adminUpdate(req, res) {
  const { status } = req.body;
  if (!["approved", "rejected"].includes(status)) {
    return res.status(400).json({ success: false, message: "Status must be approved or rejected." });
  }
  await db.query("UPDATE site_reviews SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ success: true, message: `Review ${status}.` });
}

// DELETE /api/admin/site-reviews/:id  (admin)
async function adminDelete(req, res) {
  await db.query("DELETE FROM site_reviews WHERE id = ?", [req.params.id]);
  res.json({ success: true, message: "Review deleted." });
}

module.exports = { getAll, create, adminGetAll, adminUpdate, adminDelete };