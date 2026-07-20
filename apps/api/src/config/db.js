// src/config/db.js
// Pool de connexion PostgreSQL via node-postgres (pg).

const { Pool } = require('pg');
const env = require('./env');

const pool = new Pool({
  connectionString: env.DATABASE_URL,
  // SSL requis par les hébergeurs managés (Supabase…), désactivé en local.
  ssl: env.DB_SSL ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('connect', () => {
  if (env.NODE_ENV === 'development') {
    console.log('🗄️  Connexion PostgreSQL établie');
  }
});

pool.on('error', (err) => {
  console.error('❌ Erreur inattendue du pool PostgreSQL :', err.message);
  process.exit(1);
});

/**
 * Exécute une requête SQL paramétrée.
 * @param {string} text - Requête SQL avec placeholders $1, $2, etc.
 * @param {Array} params - Paramètres de la requête
 * @returns {Promise<import('pg').QueryResult>}
 */
const query = (text, params) => pool.query(text, params);

/**
 * Exécute une fonction dans une transaction. Le client est passé au callback ;
 * COMMIT si succès, ROLLBACK si une erreur est levée.
 * @param {(client: import('pg').PoolClient) => Promise<any>} fn
 */
const withTransaction = async (fn) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

module.exports = { pool, query, withTransaction };
