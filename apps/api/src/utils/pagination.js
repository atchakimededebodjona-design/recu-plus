// src/utils/pagination.js
// Standardise la pagination sur toutes les routes de liste.

/**
 * Extrait et normalise les paramètres de pagination depuis la query string.
 * @param {object} query - req.query
 * @param {{ defaultLimit?: number, maxLimit?: number }} [options]
 * @returns {{ page: number, limit: number, offset: number }}
 */
const getPagination = (query, options = {}) => {
  const { defaultLimit = 20, maxLimit = 100 } = options;

  let page = parseInt(query.page, 10);
  let limit = parseInt(query.limit, 10);

  if (isNaN(page) || page < 1) page = 1;
  if (isNaN(limit) || limit < 1) limit = defaultLimit;
  if (limit > maxLimit) limit = maxLimit;

  return { page, limit, offset: (page - 1) * limit };
};

/**
 * Formate les métadonnées de pagination pour la réponse API.
 * @param {number} page
 * @param {number} limit
 * @param {number} totalCount
 */
const formatPagination = (page, limit, totalCount) => {
  const totalPages = Math.ceil(totalCount / limit);
  return {
    page,
    limit,
    total_count: totalCount,
    total_pages: totalPages,
    has_next: page < totalPages,
    has_previous: page > 1,
  };
};

module.exports = { getPagination, formatPagination };
