// src/modules/auth/auth.controller.js

const authService = require('./auth.service');
const { hasValidationErrors } = require('../../utils/validate');

const register = async (req, res, next) => {
  try {
    if (hasValidationErrors(req, res)) return;
    const data = await authService.register(req.body);
    return res.status(201).json({ success: true, message: 'Compte créé', data });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    if (hasValidationErrors(req, res)) return;
    const data = await authService.login(req.body);
    return res.status(200).json({ success: true, message: 'Connexion réussie', data });
  } catch (error) {
    next(error);
  }
};

const refresh = async (req, res, next) => {
  try {
    if (hasValidationErrors(req, res)) return;
    const data = await authService.refresh(req.body.refresh_token);
    return res.status(200).json({ success: true, message: 'Token rafraîchi', data });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, refresh };
