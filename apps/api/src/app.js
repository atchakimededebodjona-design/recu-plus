// src/app.js
// Point d'entrée Express — configuration de l'application Reçu+.

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');
const { globalLimiter } = require('./middlewares/rate-limit.middleware');

const authRoutes = require('./modules/auth/auth.routes');
const clientsRoutes = require('./modules/clients/clients.routes');
const invoicesRoutes = require('./modules/invoices/invoices.routes');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

// --- Middlewares globaux ---
app.use(helmet());
app.use(cors({
  origin: env.CORS_ORIGINS,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(globalLimiter);

// --- Route de santé ---
app.get('/api/v1/health', (_req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Reçu+ API est opérationnelle',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
});

// --- Documentation Swagger ---
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: 'Reçu+ API Docs' }));

// --- Routes de l'API ---
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/clients', clientsRoutes);
app.use('/api/v1/invoices', invoicesRoutes);

// --- Gestion des erreurs ---
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
