// tests/health.test.js
// Test de fumée : la route de santé répond sans dépendre de la base de données.

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_secret_acces_minimum_32_caracteres_xx';
process.env.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'test_secret_refresh_minimum_32_caracteres_x';
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/recu_plus_test';

const request = require('supertest');
const app = require('../src/app');

describe('GET /api/v1/health', () => {
  it('répond 200 et un payload opérationnel', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body).toHaveProperty('timestamp');
  });

  it('renvoie 404 sur une route inconnue', async () => {
    const res = await request(app).get('/api/v1/inconnue');
    expect(res.status).toBe(404);
    expect(res.body.code).toBe('ROUTE_NOT_FOUND');
  });
});
