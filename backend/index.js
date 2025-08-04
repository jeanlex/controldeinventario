// backend/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const port = 3001;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rutas
const productos = require('./routes/productos');
const proveedores = require('./routes/proveedores');
const inventario = require('./routes/inventario'); 

app.use('/api/productos', productos);
app.use('/api/proveedores', proveedores);
app.use('/api/inventario', inventario); 

// Inicio del servidor
app.listen(port, () => {
  console.log(`✅ Servidor backend corriendo en http://localhost:${port}`);
});
