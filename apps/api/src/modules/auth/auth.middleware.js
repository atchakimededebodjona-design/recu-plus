// src/modules/auth/auth.middleware.js
// Vérification du JWT pour les routes protégées.

const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const { AppError } = require('../../middlewares/error.middleware');

/**
 * Vérifie le token `Authorization: Bearer <token>` et attache
 * req.user = { id, email, role }.
 */
const authenticate = (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError("Token d'authentification manquant", 401, 'MISSING_TOKEN');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new AppError("Token d'authentification invalide", 401, 'INVALID_TOKEN');
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.user = { id: decoded.id, email: decoded.email, role: decoded.role };
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Le token a expiré', 401, 'TOKEN_EXPIRED'));
    }
    if (error.name === 'JsonWebTokenError') {
      return next(new AppError('Token invalide', 401, 'INVALID_TOKEN'));
    }
    if (error.isOperational) return next(error);
    return next(new AppError("Erreur d'authentification", 401, 'AUTH_ERROR'));
  }
};

module.exports = { authenticate };
