const db = require("../config/db");

// GET /api/tours
async function getAll(req, res) {
  const { category, destination_id, destination, sort = "popular", limit = 20, offset = 0 } = req.query;

  let where = ["t.is_active = 1"];
  let params = [];

  if (category) {
    where.push("t.category = ?");
    params.push(category);
  }
  if (destination_id) {
    where.push("t.destination_id = ?");
    params.push(destination_id);
  }
  if (destination) {
    where.push("d.name LIKE ?");
    params.push(`%${destination}%`);
  }

  const orderMap = {
    popular:  "t.review_count DESC",
    rating:   "t.rating DESC",
    price_asc: "t.price ASC",
    newest:   "t.is_new DESC, t.created_at DESC",
  };
  const orderBy = orderMap[sort] || "t.review_count DESC";

  const sql = `
    SELECT t.*, d.name AS destination_name, d.country, d.code AS dest_code
    FROM tours t
    JOIN destinations d ON d.id = t.destination_id
    WHERE ${where.join(" AND ")}
    ORDER BY ${orderBy}
    LIMIT ? OFFSET ?
  `;
  const [rows] = await db.query(sql, [...params, Number(limit), Number(offset)]);

  // Parse JSON columns
  const data = rows.map(parseTourJson);

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM tours t JOIN destinations d ON d.id = t.destination_id WHERE ${where.join(" AND ")}`,
    params
  );

  res.json({ success: true, total, data });
}

// GET /api/tours/:id
async function getOne(req, res) {
  const [rows] = await db.query(
    `SELECT t.*, d.name AS destination_name, d.country, d.code AS dest_code, d.from_price AS dest_from_price
     FROM tours t
     JOIN destinations d ON d.id = t.destination_id
     WHERE t.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ success: false, message: "Tour not found." });

  const tour = parseTourJson(rows[0]);

  // Fetch related data in parallel
  const [images, schedules, reviews] = await Promise.all([
    db.query("SELECT * FROM tour_images WHERE tour_id = ? ORDER BY sort_order", [tour.id]),
    db.query(
      "SELECT id, depart_date, seats_total, seats_taken, price_override FROM tour_schedules WHERE tour_id = ? AND depart_date >= CURDATE() ORDER BY depart_date",
      [tour.id]
    ),
    db.query(
      `SELECT r.*, u.name AS reviewer_name, u.avatar_url
       FROM reviews r JOIN users u ON u.id = r.user_id
       WHERE r.tour_id = ? AND r.status = 'approved'
       ORDER BY r.created_at DESC LIMIT 10`,
      [tour.id]
    ),
  ]);

  tour.images    = images[0];
  tour.schedules = schedules[0];
  tour.reviews   = reviews[0];

  res.json({ success: true, data: tour });
}

// POST /api/tours  (admin)
async function create(req, res) {
  const {
    code, title, destination_id, category, duration_days, group_min, group_max,
    price, cover_image, is_new, highlights, included, excluded, itinerary,
  } = req.body;

  const [result] = await db.query(
    `INSERT INTO tours (code, title, destination_id, category, duration_days, group_min, group_max,
      price, cover_image, is_new, highlights, included, excluded, itinerary)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [
      code, title, destination_id, category, duration_days, group_min || 2, group_max || 16,
      price, cover_image, is_new ? 1 : 0,
      JSON.stringify(highlights || []),
      JSON.stringify(included   || []),
      JSON.stringify(excluded   || []),
      JSON.stringify(itinerary  || []),
    ]
  );
  res.status(201).json({ success: true, id: result.insertId });
}

// PUT /api/tours/:id  (admin)
async function update(req, res) {
  const jsonFields = ["highlights", "included", "excluded", "itinerary"];
  const scalarFields = ["title","destination_id","category","duration_days","group_min","group_max","price","cover_image","is_new","is_active"];
  const updates = [];
  const params = [];

  scalarFields.forEach((f) => {
    if (req.body[f] !== undefined) { updates.push(`${f} = ?`); params.push(req.body[f]); }
  });
  jsonFields.forEach((f) => {
    if (req.body[f] !== undefined) { updates.push(`${f} = ?`); params.push(JSON.stringify(req.body[f])); }
  });

  if (!updates.length) return res.status(400).json({ success: false, message: "No fields to update." });
  params.push(req.params.id);
  await db.query(`UPDATE tours SET ${updates.join(", ")} WHERE id = ?`, params);
  res.json({ success: true, message: "Tour updated." });
}

// DELETE /api/tours/:id  (admin — soft delete)
async function remove(req, res) {
  await db.query("UPDATE tours SET is_active = 0 WHERE id = ?", [req.params.id]);
  res.json({ success: true, message: "Tour deactivated." });
}

// ─── Schedules ───────────────────────────────────────────────

// GET /api/tours/:id/schedules
async function getSchedules(req, res) {
  const [rows] = await db.query(
    "SELECT * FROM tour_schedules WHERE tour_id = ? AND depart_date >= CURDATE() ORDER BY depart_date",
    [req.params.id]
  );
  res.json({ success: true, data: rows });
}

// POST /api/tours/:id/schedules  (admin)
async function addSchedule(req, res) {
  const { depart_date, seats_total, price_override } = req.body;
  const [result] = await db.query(
    "INSERT INTO tour_schedules (tour_id, depart_date, seats_total, price_override) VALUES (?,?,?,?)",
    [req.params.id, depart_date, seats_total || 14, price_override || null]
  );
  res.status(201).json({ success: true, id: result.insertId });
}

// ─── Helpers ─────────────────────────────────────────────────
function parseTourJson(row) {
  const jsonFields = ["highlights", "included", "excluded", "itinerary"];
  jsonFields.forEach((f) => {
    if (typeof row[f] === "string") {
      try { row[f] = JSON.parse(row[f]); } catch { row[f] = []; }
    }
  });
  return row;
}

module.exports = { getAll, getOne, create, update, remove, getSchedules, addSchedule };
