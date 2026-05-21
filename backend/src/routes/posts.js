const express = require('express');
const router = express.Router();
const slugify = require('slugify');
const pool = require('../config/db');
const { auth, adminOnly, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

const makeSlug = (title) => slugify(title, { lower: true, strict: true });

// GET /api/posts  — public listing
router.get('/', optionalAuth, async (req, res) => {
  const { page = 1, limit = 9, category, search, featured } = req.query;
  const offset = (page - 1) * limit;
  let where = ["p.status = 'published'"];
  const params = [];

  if (category) { where.push('c.slug = ?'); params.push(category); }
  if (featured === 'true') { where.push('p.featured = 1'); }
  if (search) {
    where.push('(p.title LIKE ? OR p.excerpt LIKE ? OR p.body LIKE ?)');
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  const whereStr = where.join(' AND ');

  try {
    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) as total FROM posts p LEFT JOIN categories c ON p.category_id = c.id WHERE ${whereStr}`,
      params
    );

    const [posts] = await pool.query(
      `SELECT p.id, p.title, p.slug, p.excerpt, p.cover_image, p.published_at, p.views, p.featured,
              u.id as author_id, u.name as author_name, u.avatar as author_avatar,
              c.id as category_id, c.name as category_name, c.slug as category_slug, c.color as category_color
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE ${whereStr}
       ORDER BY p.published_at DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );

    res.json({
      posts,
      pagination: { total, page: Number(page), limit: Number(limit), pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/posts/:slug  — single post
router.get('/:slug', optionalAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, u.name as author_name, u.avatar as author_avatar, u.bio as author_bio,
              c.name as category_name, c.slug as category_slug, c.color as category_color
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.slug = ? AND p.status = 'published'`,
      [req.params.slug]
    );
    if (!rows.length) return res.status(404).json({ message: 'Post not found' });

    const post = rows[0];
    await pool.query('UPDATE posts SET views = views + 1 WHERE id = ?', [post.id]);
    post.views += 1;

    // Tags
    const [tags] = await pool.query(
      `SELECT t.id, t.name, t.slug FROM tags t
       JOIN post_tag pt ON t.id = pt.tag_id WHERE pt.post_id = ?`, [post.id]
    );
    post.tags = tags;

    // Related posts
    const [related] = await pool.query(
      `SELECT id, title, slug, cover_image, published_at FROM posts
       WHERE category_id = ? AND id != ? AND status = 'published'
       ORDER BY published_at DESC LIMIT 3`,
      [post.category_id, post.id]
    );
    post.related = related;

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/posts  — admin create
router.post('/', auth, adminOnly, upload.single('cover_image'), async (req, res) => {
  const { title, excerpt, body, category_id, status = 'draft', featured = false, tags = [] } = req.body;
  if (!title || !body) return res.status(422).json({ message: 'Title and body required' });

  const slug = makeSlug(title);
  const cover_image = req.file ? req.file.filename : null;
  const published_at = status === 'published' ? new Date() : null;

  try {
    const [result] = await pool.query(
      `INSERT INTO posts (title, slug, excerpt, body, cover_image, author_id, category_id, status, published_at, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, excerpt, body, cover_image, req.user.id, category_id || null, status, published_at, featured ? 1 : 0]
    );

    const postId = result.insertId;
    if (tags.length) {
      for (const tagName of (Array.isArray(tags) ? tags : [tags])) {
        let [tRows] = await pool.query('SELECT id FROM tags WHERE slug = ?', [makeSlug(tagName)]);
        let tagId;
        if (!tRows.length) {
          const [ins] = await pool.query('INSERT INTO tags (name, slug) VALUES (?, ?)', [tagName, makeSlug(tagName)]);
          tagId = ins.insertId;
        } else tagId = tRows[0].id;
        await pool.query('INSERT IGNORE INTO post_tag (post_id, tag_id) VALUES (?, ?)', [postId, tagId]);
      }
    }
    res.status(201).json({ message: 'Post created', id: postId, slug });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/posts/:id  — admin update
router.put('/:id', auth, adminOnly, upload.single('cover_image'), async (req, res) => {
  const { title, excerpt, body, category_id, status, featured, tags = [] } = req.body;
  const id = req.params.id;

  try {
    const [existing] = await pool.query('SELECT * FROM posts WHERE id = ?', [id]);
    if (!existing.length) return res.status(404).json({ message: 'Post not found' });

    const cover_image = req.file ? req.file.filename : existing[0].cover_image;
    const published_at = status === 'published' && !existing[0].published_at ? new Date() : existing[0].published_at;

    await pool.query(
      `UPDATE posts SET title=?, excerpt=?, body=?, cover_image=?, category_id=?, status=?, published_at=?, featured=?, updated_at=NOW()
       WHERE id = ?`,
      [title, excerpt, body, cover_image, category_id || null, status, published_at, featured ? 1 : 0, id]
    );

    await pool.query('DELETE FROM post_tag WHERE post_id = ?', [id]);
    for (const tagName of (Array.isArray(tags) ? tags : tags ? [tags] : [])) {
      let [tRows] = await pool.query('SELECT id FROM tags WHERE slug = ?', [makeSlug(tagName)]);
      let tagId;
      if (!tRows.length) {
        const [ins] = await pool.query('INSERT INTO tags (name, slug) VALUES (?, ?)', [tagName, makeSlug(tagName)]);
        tagId = ins.insertId;
      } else tagId = tRows[0].id;
      await pool.query('INSERT IGNORE INTO post_tag (post_id, tag_id) VALUES (?, ?)', [id, tagId]);
    }

    res.json({ message: 'Post updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/posts/:id
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    await pool.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: all posts (including drafts)
router.get('/admin/all', auth, adminOnly, async (req, res) => {
  const { page = 1, limit = 15 } = req.query;
  const offset = (page - 1) * limit;
  try {
    const [[{ total }]] = await pool.query('SELECT COUNT(*) as total FROM posts');
    const [posts] = await pool.query(
      `SELECT p.id, p.title, p.slug, p.status, p.featured, p.views, p.created_at, p.published_at,
              u.name as author_name, c.name as category_name
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN categories c ON p.category_id = c.id
       ORDER BY p.created_at DESC LIMIT ? OFFSET ?`,
      [Number(limit), Number(offset)]
    );
    res.json({ posts, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;