// models/Usuario.js
const mongoose = require('mongoose');

// Esquema del usuario
const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  clave: { type: String, required: true },
  confirmarClave: { type: String, required: true },
  fechaNacimiento: { type: Date, required: true },
  ciudad: { type: String, required: true }
});

module.exports = mongoose.model('Usuario', usuarioSchema);
