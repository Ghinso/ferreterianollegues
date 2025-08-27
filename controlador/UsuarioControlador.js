const modelo = require('../modelo/UsuarioModelo');

// Obtener todos los usuarios
const obtenerUsuarios = (req, res) => {
  const usuarios = modelo.getTodosUsuarios();
  res.json(usuarios);
};

// Crear usuario
const crearUsuario = (req, res) => {
  const { u1: idUsuario, u2: nombre, u3: correo } = req.body;

  if (modelo.getUsuarioById(idUsuario)) {
    return res.status(400).json({ error: 'El usuario ya existe' });
  }

  const nuevo = { idUsuario, nombre, correo };
  const usuarioCreado = modelo.addUsuario(nuevo);
  res.status(201).json(usuarioCreado);
};

// Actualizar usuario
const actualizarUsuario = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const actualizado = modelo.updateUsuario(id, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(actualizado);
};

// Eliminar usuario
const eliminarUsuario = (req, res) => {
  const id = req.params.idUsuario;

  const eliminado = modelo.deleteUsuario(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({ mensaje: 'Usuario eliminado', usuario: eliminado });
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};
