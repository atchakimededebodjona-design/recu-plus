// src/modules/auth/auth.service.js
// Logique d'authentification : inscription, connexion, rafraîchissement des tokens.

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { query } = require('../../config/db');
const env = require('../../config/env');
const { AppError } = require('../../middlewares/error.middleware');

const SALT_ROUNDS = 10;

// Champs publics d'un utilisateur (jamais le password_hash).
const PUBLIC_FIELDS = 'id, email, full_name, company_name, role, created_at';

const signTokens = (user) => {
  const payload = { id: user.id, email: user.email, role: user.role };
  const access_token = jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
  const refresh_token = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });
  return { access_token, refresh_token };
};

const register = async ({ email, password, full_name, company_name }) => {
  const existing = await query('SELECT id FROM users WHERE email = $1', [email]);
  if (existing.rowCount > 0) {
    throw new AppError('Un compte existe déjà avec cet email', 409, 'EMAIL_ALREADY_EXISTS');
  }

  const password_hash = await bcrypt.hash(password, SALT_ROUNDS);
  const result = await query(
    `INSERT INTO users (email, password_hash, full_name, company_name)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_FIELDS}`,
    [email, password_hash, full_name || null, company_name || null]
  );

  const user = result.rows[0];
  return { user, tokens: signTokens(user) };
};

const login = async ({ email, password }) => {
  const result = await query(
    `SELECT id, email, password_hash, full_name, company_name, role
     FROM users WHERE email = $1 AND deleted_at IS NULL`,
    [email]
  );
  const row = result.rows[0];
  if (!row) throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');

  const ok = await bcrypt.compare(password, row.password_hash);
  if (!ok) throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');

  const user = {
    id: row.id,
    email: row.email,
    full_name: row.full_name,
    company_name: row.company_name,
    role: row.role,
  };
  return { user, tokens: signTokens(user) };
};

const refresh = async (refresh_token) => {
  if (!refresh_token) throw new AppError('Refresh token manquant', 401, 'MISSING_REFRESH_TOKEN');

  let decoded;
  try {
    decoded = jwt.verify(refresh_token, env.JWT_REFRESH_SECRET);
  } catch (_err) {
    throw new AppError('Refresh token invalide ou expiré', 401, 'INVALID_REFRESH_TOKEN');
  }

  const result = await query(
    `SELECT ${PUBLIC_FIELDS} FROM users WHERE id = $1 AND deleted_at IS NULL`,
    [decoded.id]
  );
  const user = result.rows[0];
  if (!user) throw new AppError('Utilisateur introuvable', 401, 'USER_NOT_FOUND');

  // Rotation : de nouveaux access + refresh tokens.
  return { tokens: signTokens(user) };
};

module.exports = { register, login, refresh };
