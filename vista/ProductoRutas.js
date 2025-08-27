const express = require('express');
const router = express.Router();
const productoControlador = require('../controlador/ProductoControlador');

router.get('/', productoControlador.obtenerProductos);
router.post('/', productoControlador.crearProducto);
router.put('/:id', productoControlador.actualizarProducto);
router.delete('/:idProducto', productoControlador.eliminarProducto);

module.exports = router;
