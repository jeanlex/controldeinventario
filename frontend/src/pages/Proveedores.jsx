import React, { useState, useEffect } from "react";

const Proveedores = () => {
  const [proveedores, setProveedores] = useState([]);
  const [nuevoProveedor, setNuevoProveedor] = useState({
    nombre: "",
    telefono: "",
  });

  useEffect(() => {
    fetch("http://localhost:3001/api/proveedores")
      .then((res) => res.json())
      .then((data) => setProveedores(data))
      .catch((err) => console.error("Error al cargar proveedores:", err));
  }, []);

  const agregarProveedor = () => {
    fetch("http://localhost:3001/api/proveedores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProveedor),
    })
      .then((res) => res.json())
      .then((data) => {
        setProveedores([...proveedores, data]);
        setNuevoProveedor({ nombre: "", contacto: "" });
      })
      .catch((err) => console.error("Error al agregar proveedor:", err));
  };

  return (
    <div>
      <h2>Gestión de Proveedores</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={nuevoProveedor.nombre}
        onChange={(e) =>
          setNuevoProveedor({ ...nuevoProveedor, nombre: e.target.value })
        }
      />
      <input
        type="text"
        placeholder="Contacto"
        value={nuevoProveedor.contacto}
        onChange={(e) =>
          setNuevoProveedor({ ...nuevoProveedor, contacto: e.target.value })
        }
      />
      <button onClick={agregarProveedor}>Agregar Proveedor</button>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((prov, idx) => (
            <tr key={idx}>
              <td>{prov.nombre}</td>
              <td>{prov.contacto}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Proveedores;
