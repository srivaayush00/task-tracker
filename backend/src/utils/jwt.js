const jwt = require('jsonwebtoken');

/**
 * Signs a JWT with the given payload.
 * Expiry defaults to 7d unless overridden by JWT_EXPIRES_IN env var.
 */
const signToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

/**
 * Verifies a JWT string and returns the decoded payload.
 * Throws if the token is invalid or expired.
 */
const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { signToken, verifyToken };
