// ===============================
// IMPORTACIONES
// ===============================
import { NavLink } from "react-router-dom";
import "./Navbar.css";

// ===============================
// COMPONENTE NAVBAR
// Muestra el menú principal de navegación
// ===============================
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-contenido">
        <h2 className="navbar-logo">🎮 GameStore</h2>

        <div className="navbar-enlaces">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navbar-link activo" : "navbar-link"
            }
          >
            Inventario
          </NavLink>

          <NavLink
            to="/nuevo"
            className={({ isActive }) =>
              isActive ? "navbar-link activo" : "navbar-link"
            }
          >
            Nuevo juego
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

// ===============================
// EXPORTACIÓN DEL COMPONENTE
// ===============================
export default Navbar;