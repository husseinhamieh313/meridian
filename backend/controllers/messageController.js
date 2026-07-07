const db = require("../config/db");

// ─── USER ROUTES ──────────────────────────────────────────────

// GET /api/messages  (authenticated user - their own contact threads)
async function getUserThreads(req, res) {
  const [rows] = await db.query(
    `SELECT c.id, c.subject, c.status, c.created_at,
            (SELECT COUNT(*) FROM messages m WHERE m.contact_id = c.id AND m.from_admin = 1 AND m.is_read = 0) AS unread_replies
     FROM contacts c
     WHERE c.email = ?
     ORDER BY c.created_at DESC`,
    [req.user.email]
  );
  res.json({ success: true, data: rows });
}

// GET /api/messages/:contactId  (authenticated user - messages in a thread)
async function getThread(req, res) {
  // Verify this contact belongs to the requesting user
  const [[contact]] = await db.query(
    "SELECT * FROM contacts WHERE id = ? AND email = ?",
    [req.params.contactId, req.user.email]
  );
  if (!contact) return res.status(404).json({ success: false, message: "Thread not found." });

  const [messages] = await db.query(
    "SELECT * FROM messages WHERE contact_id = ? ORDER BY created_at ASC",
    [req.params.contactId]
  );

  // Mark admin replies as read
  await db.query(
    "UPDATE messages SET is_read = 1 WHERE contact_id = ? AND from_admin = 1 AND is_read = 0",
    [req.params.contactId]
  );

  res.json({ success: true, contact, data: messages });
}

// ─── ADMIN ROUTES ─────────────────────────────────────────────

// GET /api/admin/contacts/:id/messages  (admin - full thread)
async function adminGetThread(req, res) {
  const [[contact]] = await db.query("SELECT * FROM contacts WHERE id = ?", [req.params.id]);
  if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });

  const [messages] = await db.query(
    "SELECT * FROM messages WHERE contact_id = ? ORDER BY created_at ASC",
    [req.params.id]
  );

  res.json({ success: true, contact, data: messages });
}

// POST /api/admin/contacts/:id/reply  (admin - send reply)
async function adminReply(req, res) {
  const { body } = req.body;
  if (!body?.trim()) return res.status(400).json({ success: false, message: "Reply body is required." });

  const [[contact]] = await db.query("SELECT * FROM contacts WHERE id = ?", [req.params.id]);
  if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });

  await db.query(
    "INSERT INTO messages (contact_id, from_admin, body) VALUES (?, 1, ?)",
    [req.params.id, body.trim()]
  );

  // Update contact status to replied
  await db.query("UPDATE contacts SET status = 'replied' WHERE id = ?", [req.params.id]);

  res.status(201).json({ success: true, message: "Reply sent." });
}

module.exports = { getUserThreads, getThread, adminGetThread, adminReply };