// backend/routes/productos.js
const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener productos
router.get('/', (req, res) => {
  db.query('SELECT * FROM inventario', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Agregar producto
router.post('/', (req, res) => {
  const { producto, cantidad, ubicacion } = req.body;
  db.query('INSERT INTO inventario (producto, cantidad, ubicacion) VALUES (?, ?,?)', [producto, cantidad, ubicacion], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, producto, cantidad, ubicacion });
  });
});

module.exports = router;
