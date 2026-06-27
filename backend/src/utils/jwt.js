const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * Generate a signed JWT containing userId and role.
 * @param {number} userId - The user's database ID.
 * @param {string} role - The user's role (e.g. 'customer', 'admin').
 * @returns {string} Signed JWT string.
 */
const generateToken = (userId, role) => {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

/**
 * Verify a JWT and return its decoded payload.
 * @param {string} token - JWT string to verify.
 * @returns {{ userId: number, role: string, iat: number, exp: number }}
 * @throws {jwt.JsonWebTokenError|jwt.TokenExpiredError}
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { generateToken, verifyToken };
