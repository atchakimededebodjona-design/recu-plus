// src/modules/auth/auth.routes.js
// Routes d'authentification. Publiques, protégées par un rate limiter dédié.

const { Router } = require('express');
const controller = require('./auth.controller');
const { authLimiter } = require('../../middlewares/rate-limit.middleware');
const { registerValidator, loginValidator, refreshValidator } = require('./auth.validator');

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentification — inscription, connexion, rafraîchissement
 */

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Inscription d'un nouvel utilisateur
 *     tags: [Auth]
 *     responses:
 *       201: { description: Compte créé (renvoie user + tokens) }
 *       409: { description: Email déjà utilisé }
 */
router.post('/register', authLimiter, registerValidator, controller.register);

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Connexion (génère access + refresh tokens)
 *     tags: [Auth]
 *     responses:
 *       200: { description: Connexion réussie }
 *       401: { description: Identifiants invalides }
 */
router.post('/login', authLimiter, loginValidator, controller.login);

/**
 * @swagger
 * /api/v1/auth/refresh:
 *   post:
 *     summary: Rafraîchir un access token via un refresh token (rotation)
 *     tags: [Auth]
 *     responses:
 *       200: { description: Nouveaux tokens }
 *       401: { description: Refresh token invalide }
 */
router.post('/refresh', authLimiter, refreshValidator, controller.refresh);

module.exports = router;
