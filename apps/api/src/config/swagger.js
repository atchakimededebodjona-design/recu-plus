// src/config/swagger.js
// Spécification OpenAPI générée depuis les annotations @swagger des routes.

const swaggerJsdoc = require('swagger-jsdoc');
const env = require('./env');

const servers = [
  { url: `http://localhost:${env.PORT}`, description: 'Serveur de développement local' },
];
if (env.API_PUBLIC_URL) {
  servers.unshift({ url: env.API_PUBLIC_URL, description: 'Serveur de production' });
}

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Reçu+ API',
      version: '0.1.0',
      description: 'API REST de facturation et de reçus — écosystème SHALOM.',
    },
    servers,
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/modules/**/*.routes.js'],
};

module.exports = swaggerJsdoc(options);
