import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';

function Inventario() {
  const [inventario, setInventario] = useState([]);
  const [formData, setFormData] = useState({
    producto: '',
    cantidad: '',
    ubicacion: ''
  });

  useEffect(() => {
    fetchInventario();
  }, []);

  const fetchInventario = async () => {
    try {
      const res = await axios.get('http://localhost:3001/api/inventario');
      setInventario(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/inventario', formData);
      setFormData({ producto: '', cantidad: '', ubicacion: '' });
      fetchInventario();
    } catch (err) {
      console.error(err);
    }
  };

  
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(inventario);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Inventario");
    XLSX.writeFile(workbook, "inventario.xlsx");
  };

  return (
    <div className="container">
      <h2>Inventario</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="producto" placeholder="Nombre del producto" value={formData.nombre} onChange={handleChange} />
        <input type="number" name="cantidad" placeholder="Cantidad" value={formData.cantidad} onChange={handleChange} />
        <input type="text" name="ubicacion" placeholder="Ubicación" value={formData.ubicacion} onChange={handleChange} />
        <button type="submit">Agregar</button>
        <button type="button" onClick={exportToExcel} style={{ backgroundColor: '#28a745' }}>
          Exportar a Excel
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Ubicación</th>
          </tr>
        </thead>
        <tbody>
          {inventario.map((item, index) => (
            <tr key={index}>
              <td>{item.producto}</td>
              <td>{item.cantidad}</td>
              <td>{item.ubicacion}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Inventario;
