const express = require('express');
const router = express.Router();
const usuarioControlador = require('../controlador/UsuarioControlador');

// Rutas principales
router.get('/', usuarioControlador.obtenerUsuarios);
router.post('/', usuarioControlador.crearUsuario);
router.put('/:id', usuarioControlador.actualizarUsuario);
router.delete('/:idUsuario', usuarioControlador.eliminarUsuario);

module.exports = router;
