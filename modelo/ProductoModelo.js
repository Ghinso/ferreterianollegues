let productos = [];

// Obtener todos los productos
const getTodosProductos = () => productos;

// Buscar un producto por id
const getProductoById = (idProducto) =>
  productos.find(p => p.idProducto === idProducto);

// Agregar un nuevo producto
const addProducto = (nuevoProducto) => {
  productos.push(nuevoProducto);
  return nuevoProducto;
};

// Actualizar un producto
const updateProducto = (idProducto, data) => {
  const index = productos.findIndex(p => p.idProducto === idProducto);
  if (index === -1) return null;

  productos[index] = { ...productos[index], ...data };
  return productos[index];
};

// Eliminar un producto
const deleteProducto = (idProducto) => {
  const index = productos.findIndex(p => p.idProducto === idProducto);
  if (index === -1) return null;

  const eliminado = productos.splice(index, 1);
  return eliminado[0];
};

module.exports = {
  getTodosProductos,
  getProductoById,
  addProducto,
  updateProducto,
  deleteProducto
};