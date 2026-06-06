import { Link } from "react-router-dom";
import "../pages/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/quienessomos">Quienes Somos</Link>
      <Link to="/formulario">Formulario</Link>
      <Link to="/contador">Contador</Link>
      <Link to="/formulario1">Formulario1</Link>
      <Link to="/personaje">Personaje</Link>
    </nav>
  );
}

export default Navbar;
