// src/utils/validate.js
// Factorise la vérification des erreurs express-validator.

const { validationResult } = require('express-validator');

/**
 * Vérifie les erreurs de validation. Si présentes : répond 400 et retourne true.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {boolean} true si des erreurs ont été trouvées (réponse envoyée).
 */
const hasValidationErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      error: 'Erreurs de validation',
      code: 'VALIDATION_ERROR',
      details: errors.array().map((err) => ({ field: err.path, message: err.msg })),
    });
    return true;
  }
  return false;
};

module.exports = { hasValidationErrors };
