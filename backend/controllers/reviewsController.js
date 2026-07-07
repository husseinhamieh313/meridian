const db = require("../config/db");

// GET /api/tours/:id/reviews
async function getForTour(req, res) {
  const { limit = 10, offset = 0 } = req.query;
  const [rows] = await db.query(
    `SELECT r.id, r.rating, r.body, r.created_at, u.name AS reviewer_name, u.avatar_url
     FROM reviews r
     JOIN users u ON u.id = r.user_id
     WHERE r.tour_id = ? AND r.status = 'approved'
     ORDER BY r.created_at DESC
     LIMIT ? OFFSET ?`,
    [req.params.id, Number(limit), Number(offset)]
  );
  const [[{ total }]] = await db.query(
    "SELECT COUNT(*) AS total FROM reviews WHERE tour_id = ? AND status = 'approved'",
    [req.params.id]
  );
  res.json({ success: true, total, data: rows });
}

// POST /api/tours/:id/reviews  (authenticated)
async function create(req, res) {
  const { rating, body, booking_id } = req.body;
  if (!rating || !body) {
    return res.status(400).json({ success: false, message: "Rating and body are required." });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: "Rating must be 1–5." });
  }

  // Prevent duplicate reviews from same user on same tour
  const [existing] = await db.query(
    "SELECT id FROM reviews WHERE user_id = ? AND tour_id = ?",
    [req.user.id, req.params.id]
  );
  if (existing.length) {
    return res.status(409).json({ success: false, message: "You have already reviewed this tour." });
  }

  const [result] = await db.query(
    "INSERT INTO reviews (user_id, tour_id, booking_id, rating, body) VALUES (?,?,?,?,?)",
    [req.user.id, req.params.id, booking_id || null, rating, body.trim()]
  );
  res.status(201).json({ success: true, id: result.insertId, message: "Review submitted for approval." });
}

// GET /api/admin/reviews  (admin)
async function adminGetAll(req, res) {
  const { status = "pending", limit = 50, offset = 0 } = req.query;
  const [rows] = await db.query(
    `SELECT r.*, u.name AS reviewer_name, u.email AS reviewer_email, t.title AS tour_title
     FROM reviews r
     JOIN users u ON u.id = r.user_id
     JOIN tours t ON t.id = r.tour_id
     WHERE r.status = ?
     ORDER BY r.created_at DESC
     LIMIT ? OFFSET ?`,
    [status, Number(limit), Number(offset)]
  );
  res.json({ success: true, data: rows });
}

// PUT /api/admin/reviews/:id  (admin — approve or reject)
async function adminUpdate(req, res) {
  const { status } = req.body;
  if (!["approved", "rejected"].includes(status)) {
    return res.status(400).json({ success: false, message: "Status must be approved or rejected." });
  }
  await db.query("UPDATE reviews SET status = ? WHERE id = ?", [status, req.params.id]);

  // Keep tour rating in sync after approval/rejection
  await db.query(
    `UPDATE tours t SET
       rating       = (SELECT IFNULL(ROUND(AVG(r.rating),2),0) FROM reviews r WHERE r.tour_id = t.id AND r.status='approved'),
       review_count = (SELECT COUNT(*) FROM reviews r WHERE r.tour_id = t.id AND r.status='approved')
     WHERE t.id = (SELECT tour_id FROM reviews WHERE id = ?)`,
    [req.params.id]
  );
  res.json({ success: true, message: `Review ${status}.` });
}

// DELETE /api/admin/reviews/:id  (admin)
async function adminDelete(req, res) {
  await db.query("DELETE FROM reviews WHERE id = ?", [req.params.id]);
  res.json({ success: true, message: "Review deleted." });
}

module.exports = { getForTour, create, adminGetAll, adminUpdate, adminDelete };
