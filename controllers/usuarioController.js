// controllers/usuarioController.js
const Usuario = require('../models/Usuario');

// [POST] Registrar usuario
const registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, clave, confirmarClave, fechaNacimiento, ciudad } = req.body;

    // Validar campos vacíos
    if (!nombre || !correo || !clave || !confirmarClave || !fechaNacimiento || !ciudad) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }

    // Validar que las contraseñas coincidan
    if (clave !== confirmarClave) {
      return res.status(400).json({ mensaje: 'Las contraseñas no coinciden' });
    }

    // Verificar si el correo ya está registrado
    const usuarioExistente = await Usuario.findOne({ correo });
    if (usuarioExistente) {
      return res.status(400).json({ mensaje: 'El usuario ya está registrado' });
    }

    // Crear nuevo usuario
    const nuevoUsuario = new Usuario({
      nombre,
      correo,
      clave,
      confirmarClave,
      fechaNacimiento,
      ciudad
    });

    await nuevoUsuario.save();
    res.status(201).json({ mensaje: 'Usuario registrado correctamente' });

  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};

// [GET] Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};

// [PUT] Actualizar un usuario por su ID
const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo, clave, confirmarClave, fechaNacimiento, ciudad } = req.body;

    // Validar que las contraseñas coincidan (si se están enviando)
    if (clave && confirmarClave && clave !== confirmarClave) {
      return res.status(400).json({ mensaje: 'Las contraseñas no coinciden' });
    }

    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      id,
      { nombre, correo, clave, confirmarClave, fechaNacimiento, ciudad },
      { new: true }
    );

    if (!usuarioActualizado) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    res.json({ mensaje: 'Usuario actualizado correctamente', usuario: usuarioActualizado });

  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};

// [DELETE] Eliminar un usuario por su ID
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const usuarioEliminado = await Usuario.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    res.json({ mensaje: 'Usuario eliminado correctamente' });

  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};

module.exports = {
  registrarUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
};

