// ===============================
// IMPORTACIONES
// ===============================
import { Link } from "react-router-dom";

// ===============================
// COMPONENTE
// Se muestra cuando el usuario
// intenta acceder a una ruta inexistente.
// ===============================
function PaginaNoEncontrada() {
  return (
    <div className="app">

      <section className="encabezado">
        <h1>Error 404</h1>

        <p>
          La página que intentas visitar no existe.
        </p>

        <Link to="/">
          Volver al inicio
        </Link>
      </section>

    </div>
  );
}

// ===============================
// EXPORTACIÓN
// ===============================
export default PaginaNoEncontrada;