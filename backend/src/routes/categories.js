const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { auth, adminOnly } = require('../middleware/auth');
const slugify = require('slugify');

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const [cats] = await pool.query(
      `SELECT c.*, COUNT(p.id) as post_count
       FROM categories c
       LEFT JOIN posts p ON p.category_id = c.id AND p.status = 'published'
       GROUP BY c.id ORDER BY c.name`
    );
    res.json(cats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/categories (admin)
router.post('/', auth, adminOnly, async (req, res) => {
  const { name, description, color } = req.body;
  const slug = slugify(name, { lower: true, strict: true });
  try {
    const [r] = await pool.query(
      'INSERT INTO categories (name, slug, description, color) VALUES (?, ?, ?, ?)',
      [name, slug, description, color || '#c8614f']
    );
    res.status(201).json({ id: r.insertId, name, slug });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/categories/:id (admin)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  await pool.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
  res.json({ message: 'Category deleted' });
});

module.exports = router;