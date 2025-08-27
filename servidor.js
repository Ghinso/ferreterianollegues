const express = require('express'); 
const cors = require('cors');
const app = express();

const productoRutas = require('./vista/ProductoRutas');
const usuarioRutas = require('./vista/UsuarioRutas'); // <--- nuevo

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutasno
app.use('/productos', productoRutas);
app.use('/usuarios', usuarioRutas); // <--- nueva ruta

app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
