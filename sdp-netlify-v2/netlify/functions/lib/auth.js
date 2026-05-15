const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'sdp-directory-secret-2024';

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '12h' });
}

function verifyToken(token) {
  try { return jwt.verify(token, SECRET); } catch { return null; }
}

function getToken(event) {
  const auth = event.headers['authorization'] || event.headers['Authorization'] || '';
  return auth.startsWith('Bearer ') ? auth.slice(7) : null;
}

function requireAdmin(event) {
  const token = getToken(event);
  if (!token) return null;
  const payload = verifyToken(token);
  return (payload && payload.role === 'admin') ? payload : null;
}

module.exports = { signToken, verifyToken, getToken, requireAdmin };
