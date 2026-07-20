// src/modules/auth/auth.validator.js

const { body } = require('express-validator');

const registerValidator = [
  body('email').trim().isEmail().withMessage('Email invalide').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit contenir au moins 8 caractères'),
  body('full_name').optional().trim().isLength({ max: 150 })
    .withMessage('Le nom ne peut pas dépasser 150 caractères'),
  body('company_name').optional().trim().isLength({ max: 150 })
    .withMessage("Le nom de l'entreprise ne peut pas dépasser 150 caractères"),
];

const loginValidator = [
  body('email').trim().isEmail().withMessage('Email invalide').normalizeEmail(),
  body('password').notEmpty().withMessage('Le mot de passe est requis'),
];

const refreshValidator = [
  body('refresh_token').notEmpty().withMessage('Le refresh token est requis'),
];

module.exports = { registerValidator, loginValidator, refreshValidator };
