const express = require('express');
const router = express.Router();
const {
  registrarUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuarioController');

// [POST] Registrar un nuevo usuario
// Endpoint: /api/usuarios/registro
router.post('/registro', registrarUsuario);

// [GET] Obtener todos los usuarios registrados
// Endpoint: /api/usuarios
router.get('/', obtenerUsuarios);

// [PUT] Actualizar datos de un usuario por su ID
// Endpoint: /api/usuarios/:id
router.put('/:id', actualizarUsuario);

// [DELETE] Eliminar un usuario por su ID
// Endpoint: /api/usuarios/:id
router.delete('/:id', eliminarUsuario);

module.exports = router;
