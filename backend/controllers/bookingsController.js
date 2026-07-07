const db = require("../config/db");

function generateRef() {
  return "MRD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

// POST /api/bookings  (authenticated)
async function create(req, res) {
  const { tour_id, schedule_id, travelers, special_notes } = req.body;

  if (!tour_id || !schedule_id || !travelers) {
    return res.status(400).json({ success: false, message: "tour_id, schedule_id and travelers are required." });
  }

  // Check schedule availability
  const [[sched]] = await db.query(
    "SELECT * FROM tour_schedules WHERE id = ? AND tour_id = ?",
    [schedule_id, tour_id]
  );
  if (!sched) return res.status(404).json({ success: false, message: "Schedule not found." });

  const available = sched.seats_total - sched.seats_taken;
  if (travelers > available) {
    return res.status(409).json({ success: false, message: `Only ${available} seat(s) remaining on this departure.` });
  }

  const [[tour]] = await db.query("SELECT price FROM tours WHERE id = ?", [tour_id]);
  if (!tour) return res.status(404).json({ success: false, message: "Tour not found." });

  const unitPrice  = Number(sched.price_override || tour.price);
  const totalPrice = unitPrice * Number(travelers);
  let reference = generateRef();

  // Ensure uniqueness (retry once on collision — astronomically unlikely)
  const [existing] = await db.query("SELECT id FROM bookings WHERE reference = ?", [reference]);
  if (existing.length) reference = generateRef();

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      `INSERT INTO bookings (reference, user_id, tour_id, schedule_id, travelers, unit_price, total_price, special_notes)
       VALUES (?,?,?,?,?,?,?,?)`,
      [reference, req.user.id, tour_id, schedule_id, travelers, unitPrice, totalPrice, special_notes || null]
    );

    await conn.query(
      "UPDATE tour_schedules SET seats_taken = seats_taken + ? WHERE id = ?",
      [travelers, schedule_id]
    );

    await conn.commit();
    res.status(201).json({ success: true, bookingId: result.insertId, reference, totalPrice });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

// GET /api/bookings  (authenticated — own bookings)
async function getMine(req, res) {
  const [rows] = await db.query(
    `SELECT b.*, t.title AS tour_title, t.cover_image, d.name AS destination_name, d.country,
            s.depart_date
     FROM bookings b
     JOIN tours t        ON t.id = b.tour_id
     JOIN destinations d ON d.id = t.destination_id
     JOIN tour_schedules s ON s.id = b.schedule_id
     WHERE b.user_id = ?
     ORDER BY b.created_at DESC`,
    [req.user.id]
  );
  res.json({ success: true, data: rows });
}

// GET /api/bookings/:id  (authenticated — own booking or admin)
async function getOne(req, res) {
  const [rows] = await db.query(
    `SELECT b.*, t.title AS tour_title, t.cover_image, d.name AS destination_name, d.country,
            s.depart_date, u.name AS user_name, u.email AS user_email
     FROM bookings b
     JOIN tours t        ON t.id = b.tour_id
     JOIN destinations d ON d.id = t.destination_id
     JOIN tour_schedules s ON s.id = b.schedule_id
     JOIN users u        ON u.id = b.user_id
     WHERE b.id = ?`,
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ success: false, message: "Booking not found." });

  const booking = rows[0];
  if (req.user.role !== "admin" && booking.user_id !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied." });
  }
  res.json({ success: true, data: booking });
}

// PUT /api/bookings/:id/cancel  (authenticated — own booking)
async function cancel(req, res) {
  const [rows] = await db.query("SELECT * FROM bookings WHERE id = ?", [req.params.id]);
  if (!rows.length) return res.status(404).json({ success: false, message: "Booking not found." });

  const booking = rows[0];
  if (req.user.role !== "admin" && booking.user_id !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied." });
  }
  if (booking.status === "cancelled") {
    return res.status(409).json({ success: false, message: "Already cancelled." });
  }

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("UPDATE bookings SET status = 'cancelled' WHERE id = ?", [booking.id]);
    await conn.query(
      "UPDATE tour_schedules SET seats_taken = GREATEST(0, seats_taken - ?) WHERE id = ?",
      [booking.travelers, booking.schedule_id]
    );
    await conn.commit();
    res.json({ success: true, message: "Booking cancelled." });
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

// GET /api/admin/bookings  (admin)
async function adminGetAll(req, res) {
  const { status, limit = 50, offset = 0 } = req.query;
  let where = [];
  let params = [];

  if (status) { where.push("b.status = ?"); params.push(status); }

  const whereClause = where.length ? "WHERE " + where.join(" AND ") : "";

  const [rows] = await db.query(
    `SELECT b.*, t.title AS tour_title, d.name AS destination_name, u.name AS user_name, u.email AS user_email, s.depart_date
     FROM bookings b
     JOIN tours t        ON t.id = b.tour_id
     JOIN destinations d ON d.id = t.destination_id
     JOIN users u        ON u.id = b.user_id
     JOIN tour_schedules s ON s.id = b.schedule_id
     ${whereClause}
     ORDER BY b.created_at DESC
     LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );
  res.json({ success: true, data: rows });
}

// PUT /api/admin/bookings/:id  (admin — update status)
async function adminUpdate(req, res) {
  const { status } = req.body;
  if (!["pending","confirmed","cancelled"].includes(status)) {
    return res.status(400).json({ success: false, message: "Invalid status." });
  }
  await db.query("UPDATE bookings SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ success: true, message: "Booking status updated." });
}

module.exports = { create, getMine, getOne, cancel, adminGetAll, adminUpdate };
