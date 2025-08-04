import React, { useState, useEffect } from "react";

const Productos = () => {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    precio: "",
  });

  useEffect(() => {
    fetch("http://localhost:3001/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error al cargar productos:", err));
  }, []);

  const agregarProducto = () => {
    fetch("http://localhost:3001/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProducto),
    })
      .then((res) => res.json())
      .then((data) => {
        setProductos([...productos, data]);
        setNuevoProducto({ nombre: "", precio: "" });
      })
      .catch((err) => console.error("Error al agregar producto:", err));
  };

  return (
    <div className="bg-gray-700 text-white p-8 rounded-2xl max-w-3xl mx-auto shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Gestión de Productos</h2>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoProducto.nombre}
          onChange={(e) =>
            setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })
          }
          className="w-full p-2 rounded-md text-black"
        />
        <input
          type="number"
          placeholder="Precio"
          value={nuevoProducto.precio}
          onChange={(e) =>
            setNuevoProducto({ ...nuevoProducto, precio: e.target.value })
          }
          className="w-full p-2 rounded-md text-black"
        />
        <button
          onClick={agregarProducto}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
        >
          Agregar Producto
        </button>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Productos Registrados:</h3>
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="pb-2">Nombre</th>
              <th className="pb-2">Precio</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((prod, index) => (
              <tr key={index}>
                <td className="py-1">{prod.nombre}</td>
                <td className="py-1">${parseFloat(prod.precio).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


export default Productos;
