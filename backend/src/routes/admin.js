const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');

// GET /api/admin/stats
router.get('/stats', auth, adminOnly, async (req, res) => {
  try {
    const [[{ total_posts }]]    = await pool.query('SELECT COUNT(*) as total_posts FROM posts');
    const [[{ published }]]      = await pool.query("SELECT COUNT(*) as published FROM posts WHERE status='published'");
    const [[{ total_comments }]] = await pool.query('SELECT COUNT(*) as total_comments FROM comments');
    const [[{ total_users }]]    = await pool.query('SELECT COUNT(*) as total_users FROM users');
    const [[{ total_views }]]    = await pool.query('SELECT COALESCE(SUM(views),0) as total_views FROM posts');

    const [topPosts] = await pool.query(
      'SELECT title, slug, views FROM posts ORDER BY views DESC LIMIT 5'
    );

    res.json({ total_posts, published, total_comments, total_users, total_views, topPosts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/admin/users
router.get('/users', auth, adminOnly, async (req, res) => {
  const [users] = await pool.query(
    `SELECT u.id, u.name, u.email, u.role, u.created_at,
            COUNT(DISTINCT p.id) as post_count,
            COUNT(DISTINCT c.id) as comment_count
     FROM users u
     LEFT JOIN posts p ON p.author_id = u.id
     LEFT JOIN comments c ON c.user_id = u.id
     GROUP BY u.id ORDER BY u.created_at DESC`
  );
  res.json(users);
});

// PUT /api/admin/users/:id/role
router.put('/users/:id/role', auth, adminOnly, async (req, res) => {
  const { role } = req.body;
  if (!['user','author','admin'].includes(role)) return res.status(422).json({ message: 'Invalid role' });
  await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, req.params.id]);
  res.json({ message: 'Role updated' });
});

module.exports = router;