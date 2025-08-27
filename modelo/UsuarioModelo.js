let usuarios = [];

// Obtener todos los usuarios
const getTodosUsuarios = () => usuarios;

// Buscar un usuario por id
const getUsuarioById = (idUsuario) =>
  usuarios.find(u => u.idUsuario === idUsuario);

// Agregar usuario
const addUsuario = (nuevoUsuario) => {
  usuarios.push(nuevoUsuario);
  return nuevoUsuario;
};

// Actualizar usuario
const updateUsuario = (idUsuario, data) => {
  const index = usuarios.findIndex(u => u.idUsuario === idUsuario);
  if (index === -1) return null;

  usuarios[index] = { ...usuarios[index], ...data };
  return usuarios[index];
};

// Eliminar usuario
const deleteUsuario = (idUsuario) => {
  const index = usuarios.findIndex(u => u.idUsuario === idUsuario);
  if (index === -1) return null;

  const eliminado = usuarios.splice(index, 1);
  return eliminado[0];
};

module.exports = {
  getTodosUsuarios,
  getUsuarioById,
  addUsuario,
  updateUsuario,
  deleteUsuario
};
