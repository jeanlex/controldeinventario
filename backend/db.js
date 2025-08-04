// backend/db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'inventarios',       
  password: 'Inv2025*', 
  database: 'inventario_db'  
});

connection.connect((err) => {
  if (err) {
    console.error('Error de conexión a MySQL:', err);
  } else {
    console.log('Conectado a la base de datos MySQL ✅');
  }
});

module.exports = connection;
