const express = require('express');
const jwt = require('jsonwebtoken');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * POST /api/auth/login
 * Authenticates the admin user against credentials configured in .env.
 */
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};

  const expectedUsername = process.env.ADMIN_USERNAME || 'meyham_admin';
  const expectedPassword = process.env.ADMIN_PASSWORD || 'Meyham@2026';

  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    username.trim() !== expectedUsername ||
    password !== expectedPassword
  ) {
    return res.status(401).json({ message: 'Invalid username or password.' });
  }

  const secret = process.env.JWT_SECRET || 'meyham_sports_academy_jwt_secret_2026';
  const token = jwt.sign(
    { username: expectedUsername, role: 'admin' },
    secret,
    { expiresIn: '12h' }
  );

  return res.json({
    token,
    user: { username: expectedUsername, role: 'admin' },
  });
});

/**
 * GET /api/auth/verify
 * Checks if the current Bearer JWT is valid.
 */
router.get('/verify', requireAdmin, (req, res) => {
  return res.json({
    valid: true,
    user: req.admin,
  });
});

module.exports = router;
