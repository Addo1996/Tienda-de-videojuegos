// ===============================
// IMPORTACIONES
// ===============================
import { useEffect, useState } from "react";
import {
    useLocation,
    useNavigate,
} from "react-router-dom";
import "./FormularioVideojuego.css";

// ===============================
// COMPONENTE FORMULARIO
// Permite registrar un nuevo videojuego.
// Más adelante también servirá para editar.
// ===============================
function FormularioVideojuego({ onAgregar, onActualizar }) {

    const navigate = useNavigate();
    // ===============================
    // RECUPERAR DATOS DE LA RUTA
    // Obtiene el videojuego enviado
    // desde la tabla para editar.
    // ===============================
    const location = useLocation();

    const videojuegoSeleccionado =
        location.state?.videojuego || null;
    // ===============================
    // ESTADOS DEL FORMULARIO
    // Almacenan la información ingresada
    // por el usuario.
    // ===============================
    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [plataforma, setPlataforma] = useState("PlayStation 5");
    const [lanzamiento, setLanzamiento] = useState("");
    const [precio, setPrecio] = useState("");
    const [progreso, setProgreso] = useState(0);
    const [disponible, setDisponible] = useState(true);

    // ===============================
    // CARGAR DATOS PARA EDICIÓN
    // Si existe un videojuego recibido,
    // llena automáticamente el formulario.
    // Si no existe, limpia todos los campos.
    // ===============================
    useEffect(() => {
        if (videojuegoSeleccionado) {
            setTitulo(videojuegoSeleccionado.titulo);
            setGenero(videojuegoSeleccionado.genero);
            setPlataforma(videojuegoSeleccionado.plataforma);
            setLanzamiento(videojuegoSeleccionado.lanzamiento);
            setPrecio(videojuegoSeleccionado.precio);
            setProgreso(videojuegoSeleccionado.progreso);
            setDisponible(videojuegoSeleccionado.disponible);
        } else {
            setTitulo("");
            setGenero("");
            setPlataforma("PlayStation 5");
            setLanzamiento("");
            setPrecio("");
            setProgreso(0);
            setDisponible(true);
        }
    }, [videojuegoSeleccionado]);

    // ===============================
    // ENVÍO DEL FORMULARIO
    // Registra un videojuego nuevo o actualiza
    // uno existente según el modo del formulario.
    // ===============================
    function manejarSubmit(e) {
        e.preventDefault();

        const datosVideojuego = {
            titulo,
            genero,
            plataforma,
            lanzamiento: Number(lanzamiento),
            precio: Number(precio),
            progreso: Number(progreso),
            disponible
        };

        if (videojuegoSeleccionado) {
            const videojuegoActualizado = {
                ...datosVideojuego,
                id: videojuegoSeleccionado.id
            };

            onActualizar(videojuegoActualizado);
        } else {
            onAgregar(datosVideojuego);
        }

        navigate("/");
    }

   return (
    <main className="pagina-formulario">

        {/* ===============================
            ENCABEZADO
        =============================== */}
        <section className="encabezado-formulario">
            <h1>
                {videojuegoSeleccionado
                    ? "Editar Videojuego"
                    : "Registrar Videojuego"}
            </h1>

            <p>
                Complete la información del videojuego.
            </p>
        </section>

        {/* ===============================
            FORMULARIO
        =============================== */}
        <form
            className="formulario-videojuego"
            onSubmit={manejarSubmit}
        >
            <div className="campo-formulario">
                <label htmlFor="titulo">
                    Título
                </label>

                <input
                    id="titulo"
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    placeholder="Ejemplo: God of War Ragnarök"
                    required
                />
            </div>

            <div className="campo-formulario">
                <label htmlFor="genero">
                    Género
                </label>

                <input
                    id="genero"
                    type="text"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                    placeholder="Ejemplo: Acción y aventura"
                    required
                />
            </div>

            <div className="campo-formulario">
                <label htmlFor="plataforma">
                    Plataforma
                </label>

                <select
                    id="plataforma"
                    value={plataforma}
                    onChange={(e) => setPlataforma(e.target.value)}
                >
                    <option value="PlayStation 4">
                        PlayStation 4
                    </option>

                    <option value="PlayStation 5">
                        PlayStation 5
                    </option>
                </select>
            </div>

            <div className="campo-formulario">
                <label htmlFor="lanzamiento">
                    Año de lanzamiento
                </label>

                <input
                    id="lanzamiento"
                    type="number"
                    min="1970"
                    max="2030"
                    value={lanzamiento}
                    onChange={(e) => setLanzamiento(e.target.value)}
                    placeholder="Ejemplo: 2025"
                    required
                />
            </div>

            <div className="campo-formulario">
                <label htmlFor="precio">
                    Precio
                </label>

                <input
                    id="precio"
                    type="number"
                    min="0"
                    step="0.01"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    placeholder="Ejemplo: 59.99"
                    required
                />
            </div>

            <div className="campo-formulario campo-progreso">
                <label htmlFor="progreso">
                    Progreso: {Math.round(progreso * 100)}%
                </label>

                <input
                    id="progreso"
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={progreso}
                    onChange={(e) => setProgreso(e.target.value)}
                />
            </div>

            <div className="campo-disponibilidad">
                <input
                    id="disponible"
                    type="checkbox"
                    checked={disponible}
                    onChange={(e) =>
                        setDisponible(e.target.checked)
                    }
                />

                <label htmlFor="disponible">
                    Videojuego disponible
                </label>
            </div>

            <div className="acciones-formulario">
                <button
                    type="button"
                    className="boton-cancelar"
                    onClick={() => navigate("/")}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="boton-guardar"
                >
                    {videojuegoSeleccionado
                        ? "Actualizar Videojuego"
                        : "Guardar Videojuego"}
                </button>
            </div>
        </form>
    </main>
);
}

// ===============================
// EXPORTACIÓN
// ===============================
export default FormularioVideojuego;