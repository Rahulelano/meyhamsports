const jwt = require('jsonwebtoken');

/**
 * Verifies the Bearer JWT token issued at /api/auth/login.
 */
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ message: 'Admin authentication required.' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'meyham_sports_academy_jwt_secret_2026';
    const decoded = jwt.verify(token, secret);
    req.admin = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired admin session. Please log in again.' });
  }
}

module.exports = { requireAdmin };
