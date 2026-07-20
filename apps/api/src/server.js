// src/server.js
// Démarrage du serveur HTTP.

const app = require('./app');
const env = require('./config/env');

app.listen(env.PORT, () => {
  console.log('================================================');
  console.log('🧾  Reçu+ API démarrée avec succès');
  console.log(`📡 Port        : ${env.PORT}`);
  console.log(`🌍 Environnement: ${env.NODE_ENV}`);
  console.log(`📚 Swagger     : http://localhost:${env.PORT}/api-docs`);
  console.log('================================================');
});
