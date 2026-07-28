// ===============================
// IMPORTACIONES
// ===============================
import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import videojuegosData from "./data/videojuegos";

import Navbar from "./components/Navbar";
import TablaVideojuegos from "./components/TablaVideojuegos";
import FormularioVideojuego from "./components/FormularioVideojuego";
import PaginaNoEncontrada from "./components/PaginaNoEncontrada";
// ===============================
// NOTIFICACIONES
// ===============================
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./App.css";



// ===============================
// COMPONENTE PRINCIPAL
// Administra el estado, las funciones CRUD
// y las rutas de la aplicación.
// ===============================
function App() {
  // ===============================
  // ESTADO PRINCIPAL
  // Recupera los videojuegos guardados.
  // Si no existen datos, utiliza la lista inicial.
  // ===============================
  const [videojuegos, setVideojuegos] = useState(() => {
    const videojuegosGuardados =
      localStorage.getItem("videojuegos");

    return videojuegosGuardados
      ? JSON.parse(videojuegosGuardados)
      : videojuegosData;
  });
  const navigate = useNavigate();

  // ===============================
  // PERSISTENCIA EN LOCALSTORAGE
  // Guarda automáticamente la lista cada vez
  // que se agrega, edita o elimina un videojuego.
  // ===============================
  useEffect(() => {
    localStorage.setItem(
      "videojuegos",
      JSON.stringify(videojuegos)
    );
  }, [videojuegos]);

  // ===============================
  // AGREGAR VIDEOJUEGO
  // ===============================
  function agregarVideojuego(nuevoVideojuego) {
    const videojuegoConId = {
      ...nuevoVideojuego,
      id: Date.now(),
    };

    setVideojuegos([...videojuegos, videojuegoConId]);
    toast.success("Videojuego registrado correctamente.");
  }

  // ===============================
  // ELIMINAR VIDEOJUEGO
  // ===============================
  function eliminarVideojuego(id) {
    const confirmar = window.confirm(
      "¿Estás seguro de que deseas eliminar este videojuego?"
    );

    if (!confirmar) {
      return;
    }

    const videojuegosActualizados = videojuegos.filter(
      (videojuego) => videojuego.id !== id
    );

    setVideojuegos(videojuegosActualizados);
    toast.error("Videojuego eliminado.");
  }

  // ===============================
  // EDITAR VIDEOJUEGO
  // Envía el videojuego seleccionado
  // al formulario mediante el estado de la ruta.
  // ===============================
  function editarVideojuego(videojuego) {
    navigate("/nuevo", {
      state: {
        videojuego,
      },
    });
  }

  // ===============================
  // ACTUALIZAR VIDEOJUEGO
  // Reemplaza los datos del registro que
  // tenga el mismo ID.
  // ===============================
  function actualizarVideojuego(videojuegoActualizado) {
    const videojuegosActualizados = videojuegos.map((videojuego) =>
      videojuego.id === videojuegoActualizado.id
        ? videojuegoActualizado
        : videojuego
    );

    setVideojuegos(videojuegosActualizados);
    toast.info("Videojuego actualizado correctamente.");
  }

  return (
    <>
      <Navbar />

      <Routes>
        {/* ===============================
            RUTA PRINCIPAL
            Muestra el inventario.
        =============================== */}
        <Route
          path="/"
          element={
            <main className="app">
              <section className="encabezado">
                <h1>Tienda de Videojuegos PlayStation</h1>

                <p>
                  Catálogo de videojuegos para PlayStation 4 y PlayStation 5.
                </p>
              </section>

              <TablaVideojuegos
                videojuegos={videojuegos}
                onEliminar={eliminarVideojuego}
                onEditar={editarVideojuego}
              />
            </main>
          }
        />

        {/* ===============================
            RUTA DEL FORMULARIO
            Se utilizará para registrar y editar.
        =============================== */}
        <Route
          path="/nuevo"
          element={
            <FormularioVideojuego
              onAgregar={agregarVideojuego}
              onActualizar={actualizarVideojuego}
            />
          }
        />

        <Route
          path="*"
          element={<PaginaNoEncontrada />}
        />
      </Routes>
      {/* ===============================
        CONTENEDOR DE NOTIFICACIONES
      ================================ */}
      <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  );
}

// ===============================
// EXPORTACIÓN
// ===============================
export default App;