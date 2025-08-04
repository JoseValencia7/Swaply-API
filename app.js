// app.js
require('dotenv').config(); // Cargar variables de entorno
const express = require('express');
const mongoose = require('mongoose');
const usuarioRoutes = require('./routes/usuarioRoutes');
const conectarDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Conexión a la base de datos
conectarDB();

// Middleware para interpretar JSON
app.use(express.json());

// Rutas de usuario
app.use('/api/usuarios', usuarioRoutes);

// Inicio del servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

