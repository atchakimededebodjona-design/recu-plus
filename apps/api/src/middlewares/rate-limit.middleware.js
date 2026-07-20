// src/middlewares/rate-limit.middleware.js
// Limitation de débit (rate limiting).

const rateLimit = require('express-rate-limit');

/**
 * Routes d'authentification (login, register, refresh) : 10 req / 15 min / IP.
 * Protège contre la force brute et le credential stuffing.
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Trop de tentatives. Veuillez réessayer dans 15 minutes.',
    code: 'TOO_MANY_REQUESTS',
  },
});

/** Limiteur global : 100 req / 15 min / IP. */
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Trop de requêtes. Veuillez réessayer plus tard.',
    code: 'TOO_MANY_REQUESTS',
  },
});

module.exports = { authLimiter, globalLimiter };
