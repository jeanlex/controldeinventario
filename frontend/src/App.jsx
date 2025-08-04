import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Productos from "./pages/Productos";
import Proveedores from "./pages/Proveedores";
import Inventario from "./pages/Inventario";
import Inicio from "./pages/Inicio";
import './App.css';


function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/proveedores">Proveedores</Link>
        <Link to="/inventario">Inventario</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/inventario" element={<Inventario />} />
      </Routes>
    </Router>
  );
}

export default App;
