const functions = require('firebase-functions');
const express = require('express');
const cors = require('cors');

// Importar tu aplicación Express existente
const app = require('../dist/index.js');

// Configurar CORS para Firebase Functions
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://caltermanmf.web.app',
    'https://caltermanmf.firebaseapp.com'
  ],
  credentials: true
}));

// Exportar como Firebase Function
exports.api = functions.https.onRequest(app);
