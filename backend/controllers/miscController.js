const db = require("../config/db");

// ─── CONTACT ─────────────────────────────────────────────────

// POST /api/contact
async function submitContact(req, res) {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Name, email and message are required." });
  }
  await db.query(
    "INSERT INTO contacts (name, email, subject, message) VALUES (?,?,?,?)",
    [name.trim(), email.toLowerCase().trim(), subject || null, message.trim()]
  );
  res.status(201).json({ success: true, message: "Message received. We'll reply within one business day." });
}

// GET /api/admin/contacts  (admin)
async function adminGetContacts(req, res) {
  const { status, limit = 50, offset = 0 } = req.query;
  let where = [];
  let params = [];
  if (status) { where.push("status = ?"); params.push(status); }
  const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";
  const [rows] = await db.query(
    `SELECT * FROM contacts ${whereClause} ORDER BY created_at DESC LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );
  res.json({ success: true, data: rows });
}

// PUT /api/admin/contacts/:id  (admin)
async function adminUpdateContact(req, res) {
  const { status } = req.body;
  await db.query("UPDATE contacts SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ success: true, message: "Contact updated." });
}

// ─── NEWSLETTER ──────────────────────────────────────────────

// POST /api/newsletter
async function subscribe(req, res) {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: "Email is required." });

  // Upsert — re-activates unsubscribed email
  await db.query(
    "INSERT INTO newsletter (email) VALUES (?) ON DUPLICATE KEY UPDATE is_active = 1",
    [email.toLowerCase().trim()]
  );
  res.status(201).json({ success: true, message: "Subscribed." });
}

// DELETE /api/newsletter  (unsubscribe by email in body)
async function unsubscribe(req, res) {
  const { email } = req.body;
  await db.query("UPDATE newsletter SET is_active = 0 WHERE email = ?", [email]);
  res.json({ success: true, message: "Unsubscribed." });
}

// ─── WISHLIST ────────────────────────────────────────────────

// GET /api/wishlist  (authenticated)
async function getWishlist(req, res) {
  const [rows] = await db.query(
    `SELECT t.id, t.title, t.cover_image, t.price, t.rating, t.duration_days,
            d.name AS destination_name, d.country, w.added_at
     FROM wishlist w
     JOIN tours t        ON t.id = w.tour_id
     JOIN destinations d ON d.id = t.destination_id
     WHERE w.user_id = ?
     ORDER BY w.added_at DESC`,
    [req.user.id]
  );
  res.json({ success: true, data: rows });
}

// POST /api/wishlist/:tourId  (authenticated)
async function addToWishlist(req, res) {
  await db.query(
    "INSERT IGNORE INTO wishlist (user_id, tour_id) VALUES (?,?)",
    [req.user.id, req.params.tourId]
  );
  res.status(201).json({ success: true, message: "Added to wishlist." });
}

// DELETE /api/wishlist/:tourId  (authenticated)
async function removeFromWishlist(req, res) {
  await db.query(
    "DELETE FROM wishlist WHERE user_id = ? AND tour_id = ?",
    [req.user.id, req.params.tourId]
  );
  res.json({ success: true, message: "Removed from wishlist." });
}

// ─── ADMIN DASHBOARD STATS ───────────────────────────────────

// GET /api/admin/stats  (admin)
async function adminStats(req, res) {
  const [
    [bookings], [revenue], [users], [tours], [pendingReviews], [newContacts],
  ] = await Promise.all([
    db.query("SELECT COUNT(*) AS total, SUM(CASE WHEN status='confirmed' THEN 1 ELSE 0 END) AS confirmed FROM bookings"),
    db.query("SELECT IFNULL(SUM(total_price),0) AS total FROM bookings WHERE status='confirmed'"),
    db.query("SELECT COUNT(*) AS total FROM users WHERE role='user'"),
    db.query("SELECT COUNT(*) AS total FROM tours WHERE is_active=1"),
    db.query("SELECT COUNT(*) AS total FROM reviews WHERE status='pending'"),
    db.query("SELECT COUNT(*) AS total FROM contacts WHERE status='new'"),
  ]);

  const [[topTour]] = await db.query(
    `SELECT t.title, COUNT(*) AS booking_count
     FROM bookings b JOIN tours t ON t.id = b.tour_id
     WHERE b.status = 'confirmed'
     GROUP BY b.tour_id ORDER BY booking_count DESC LIMIT 1`
  );

  res.json({
    success: true,
    data: {
      bookings:       bookings[0],
      revenue:        revenue[0].total,
      users:          users[0].total,
      tours:          tours[0].total,
      pendingReviews: pendingReviews[0].total,
      newContacts:    newContacts[0].total,
      topTour:        topTour || null,
    },
  });
}

module.exports = {
  submitContact, adminGetContacts, adminUpdateContact,
  subscribe, unsubscribe,
  getWishlist, addToWishlist, removeFromWishlist,
  adminStats,
};
