const modelo = require('../modelo/ProductoModelo');

// Obtener todos los productos
const obtenerProductos = (req, res) => {
  const productos = modelo.getTodosProductos();
  res.json(productos);
};

// Crear un producto
const crearProducto = (req, res) => {
  const { p1: idProducto, p2: nombre, p3: precio, p4: stock } = req.body;

  if (modelo.getProductoById(idProducto)) {
    return res.status(400).json({ error: 'El producto ya existe' });
  }

  const nuevo = { idProducto, nombre, precio, stock };
  const productoCreado = modelo.addProducto(nuevo);
  res.status(201).json(productoCreado);
};

// Actualizar un producto
const actualizarProducto = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const actualizado = modelo.updateProducto(id, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(actualizado);
};

// Eliminar un producto
const eliminarProducto = (req, res) => {
  const id = req.params.idProducto;

  const eliminado = modelo.deleteProducto(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json({ mensaje: 'Producto eliminado', producto: eliminado });
};

module.exports = {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
