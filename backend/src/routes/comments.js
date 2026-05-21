const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

// GET /api/posts/:postId/comments
router.get('/posts/:postId/comments', async (req, res) => {
  try {
    const [comments] = await pool.query(
      `SELECT c.id, c.body, c.created_at, c.parent_id,
              u.id as user_id, u.name as user_name, u.avatar as user_avatar
       FROM comments c
       JOIN users u ON c.user_id = u.id
       WHERE c.post_id = ? AND c.approved = 1
       ORDER BY c.created_at ASC`,
      [req.params.postId]
    );

    // Nest replies under parents
    const map = {};
    const roots = [];
    comments.forEach(c => { c.replies = []; map[c.id] = c; });
    comments.forEach(c => {
      if (c.parent_id) map[c.parent_id]?.replies.push(c);
      else roots.push(c);
    });

    res.json(roots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/posts/:postId/comments
router.post('/posts/:postId/comments', auth, async (req, res) => {
  const { body, parent_id } = req.body;
  if (!body?.trim()) return res.status(422).json({ message: 'Comment body required' });

  try {
    const [r] = await pool.query(
      'INSERT INTO comments (post_id, user_id, body, parent_id) VALUES (?, ?, ?, ?)',
      [req.params.postId, req.user.id, body, parent_id || null]
    );
    res.status(201).json({
      id: r.insertId, body, parent_id: parent_id || null,
      user_id: req.user.id, user_name: req.user.name,
      created_at: new Date().toISOString(), replies: []
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/comments/:id
router.delete('/comments/:id', auth, async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM comments WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  if (rows[0].user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not allowed' });
  }
  await pool.query('DELETE FROM comments WHERE id = ?', [req.params.id]);
  res.json({ message: 'Deleted' });
});

// GET /api/comments (admin all)
router.get('/comments', auth, adminOnly, async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const offset = (page - 1) * limit;
  const [[{ total }]] = await pool.query('SELECT COUNT(*) as total FROM comments');
  const [comments] = await pool.query(
    `SELECT c.*, u.name as user_name, p.title as post_title, p.slug as post_slug
     FROM comments c
     JOIN users u ON c.user_id = u.id
     JOIN posts p ON c.post_id = p.id
     ORDER BY c.created_at DESC LIMIT ? OFFSET ?`,
    [Number(limit), Number(offset)]
  );
  res.json({ comments, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
});

module.exports = router;