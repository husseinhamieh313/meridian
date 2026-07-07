const db = require("../config/db");

// GET /api/blog
async function getAll(req, res) {
  const { category, search, limit = 12, offset = 0 } = req.query;

  let where = ["is_published = 1"];
  let params = [];

  if (category) {
    where.push("category = ?");
    params.push(category);
  }
  if (search) {
    where.push("(title LIKE ? OR excerpt LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }

  const whereClause = "WHERE " + where.join(" AND ");

  const [rows] = await db.query(
    `SELECT id, slug, title, category, excerpt, cover_image, read_time, published_at
     FROM blog_posts
     ${whereClause}
     ORDER BY published_at DESC
     LIMIT ? OFFSET ?`,
    [...params, Number(limit), Number(offset)]
  );

  const [[{ total }]] = await db.query(
    `SELECT COUNT(*) AS total FROM blog_posts ${whereClause}`,
    params
  );

  res.json({ success: true, total, data: rows });
}

// GET /api/blog/:slug
async function getOne(req, res) {
  const [rows] = await db.query(
    `SELECT p.*, u.name AS author_name
     FROM blog_posts p
     LEFT JOIN users u ON u.id = p.author_id
     WHERE p.slug = ? AND p.is_published = 1`,
    [req.params.slug]
  );
  if (!rows.length) return res.status(404).json({ success: false, message: "Post not found." });
  res.json({ success: true, data: rows[0] });
}

// POST /api/admin/blog  (admin)
async function create(req, res) {
  const { slug, title, category, excerpt, body, cover_image, read_time, is_published } = req.body;
  if (!slug || !title || !body) {
    return res.status(400).json({ success: false, message: "slug, title and body are required." });
  }
  const published_at = is_published ? new Date() : null;

  const [result] = await db.query(
    `INSERT INTO blog_posts (slug, title, category, excerpt, body, cover_image, author_id, read_time, is_published, published_at)
     VALUES (?,?,?,?,?,?,?,?,?,?)`,
    [slug, title, category || "Guides", excerpt, body, cover_image, req.user.id,
     read_time || 5, is_published ? 1 : 0, published_at]
  );
  res.status(201).json({ success: true, id: result.insertId });
}

// PUT /api/admin/blog/:id  (admin)
async function update(req, res) {
  const fields = ["title","category","excerpt","body","cover_image","read_time","is_published"];
  const updates = [];
  const params = [];

  fields.forEach((f) => {
    if (req.body[f] !== undefined) {
      updates.push(`${f} = ?`);
      params.push(req.body[f]);
    }
  });

  // Set published_at when publishing for the first time
  if (req.body.is_published === true || req.body.is_published === 1) {
    updates.push("published_at = IFNULL(published_at, NOW())");
  }

  if (!updates.length) return res.status(400).json({ success: false, message: "No fields to update." });
  params.push(req.params.id);
  await db.query(`UPDATE blog_posts SET ${updates.join(", ")} WHERE id = ?`, params);
  res.json({ success: true, message: "Post updated." });
}

// DELETE /api/admin/blog/:id  (admin)
async function remove(req, res) {
  await db.query("DELETE FROM blog_posts WHERE id = ?", [req.params.id]);
  res.json({ success: true, message: "Post deleted." });
}

module.exports = { getAll, getOne, create, update, remove };
