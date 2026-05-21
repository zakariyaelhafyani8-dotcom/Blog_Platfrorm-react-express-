const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { auth } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

/**
 * GET /api/profile/me
 * Get current user profile
 */
router.get('/me', auth, async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT id, name, email, bio, role, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (!rows.length) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

/**
 * PUT /api/profile/update
 * Update profile (name, bio)
 */
router.put('/update', auth, async (req, res) => {
    const { name, bio } = req.body;

    try {
        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        await pool.query(
            'UPDATE users SET name = ?, bio = ? WHERE id = ?',
            [name, bio || null, req.user.id]
        );

        res.json({
            message: 'Profile updated successfully',
            user: {
                id: req.user.id,
                name,
                bio: bio || null,
            },
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//add avatar

router.put(
    '/avatar',
    auth,
    upload.single('avatar'),
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({ message: 'No file uploaded' });
            }

            const avatarPath = `/uploads/${req.file.filename}`;

            await pool.query(
                'UPDATE users SET avatar = ? WHERE id = ?',
                [avatarPath, req.user.id]
            );

            res.json({
                message: 'Profile image updated',
                avatar: avatarPath,
            });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    }
);

/**
 * PATCH /api/profile/bio
 * Update only bio
 */
router.patch('/bio', auth, async (req, res) => {
    const { bio } = req.body;

    try {
        await pool.query(
            'UPDATE users SET bio = ? WHERE id = ?',
            [bio, req.user.id]
        );

        res.json({
            message: 'Bio updated',
            bio,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

/**
 * DELETE /api/profile
 * Delete account
 */
router.delete('/', auth, async (req, res) => {
    try {
        await pool.query('DELETE FROM users WHERE id = ?', [req.user.id]);

        res.json({ message: 'Account deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;