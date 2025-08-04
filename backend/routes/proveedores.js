// backend/routes/productos.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener productos
router.get('/', (req, res) => {
  db.query('SELECT * FROM proveedores', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Agregar producto
router.post('/', (req, res) => {
  const { nombre, contacto } = req.body;
  db.query('INSERT INTO proveedores (nombre, contacto) VALUES (?, ?)', [nombre, contacto], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, nombre, contacto });
  });
});

module.exports = router;
