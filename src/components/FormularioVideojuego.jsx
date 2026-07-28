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
    const [sinopsis, setSinopsis] = useState("");
    const [calificacion, setCalificacion] = useState("");
    const [precio, setPrecio] = useState("");
    const [progreso, setProgreso] = useState(0);
    const [disponible, setDisponible] = useState(true);
    const [errores, setErrores] = useState({});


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
            setSinopsis(videojuegoSeleccionado.sinopsis || "");
            setCalificacion(videojuegoSeleccionado.calificacion || "");
            setPrecio(videojuegoSeleccionado.precio);
            setProgreso(videojuegoSeleccionado.progreso);
            setDisponible(videojuegoSeleccionado.disponible);
        } else {
            setTitulo("");
            setGenero("");
            setPlataforma("PlayStation 5");
            setLanzamiento("");
            setSinopsis("");
            setCalificacion("");
            setPrecio("");
            setProgreso(0);
            setDisponible(true);
        }
    }, [videojuegoSeleccionado]);

    // ===============================
    // VALIDACIÓN DEL FORMULARIO
    // Verifica que todos los datos
    // cumplan las reglas antes de guardar.
    // ===============================
    function validarFormulario() {

        const erroresActivos = {};

        if (titulo.trim() === "") {
            erroresActivos.titulo =
                "El título es obligatorio.";
        }

        if (sinopsis.trim().length < 10) {
            erroresActivos.sinopsis =
                "La sinopsis debe tener mínimo 10 caracteres.";
        }

        if (
            calificacion === "" ||
            Number(calificacion) < 1 ||
            Number(calificacion) > 100
        ) {
            erroresActivos.calificacion =
                "La calificación debe estar entre 1 y 100.";
        }

        if (lanzamiento === "") {
            erroresActivos.lanzamiento =
                "La fecha de lanzamiento es obligatoria.";
        }

        const fechaActual =
            new Date().toISOString().split("T")[0];

        if (
            lanzamiento !== "" &&
            lanzamiento > fechaActual
        ) {
            erroresActivos.lanzamiento =
                "La fecha no puede ser futura.";
        }

        if (
            precio === "" ||
            Number(precio) <= 0
        ) {
            erroresActivos.precio =
                "El precio debe ser mayor que cero.";
        }

        return erroresActivos;
    }

    // ===============================
    // ENVÍO DEL FORMULARIO
    // Registra un videojuego nuevo o actualiza
    // uno existente según el modo del formulario.
    // ===============================
    function manejarSubmit(e) {
        e.preventDefault();

        const erroresActivos = validarFormulario();

        if (Object.keys(erroresActivos).length > 0) {
            setErrores(erroresActivos);
            return;
        }

        setErrores({});

        const datosVideojuego = {
            titulo,
            genero,
            plataforma,
            lanzamiento,
            sinopsis,
            calificacion: Number(calificacion),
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
                        onChange={(e) => {
                            setTitulo(e.target.value);
                            setErrores({ ...errores, titulo: "" });
                        }}
                        placeholder="Ejemplo: God of War Ragnarök"
                        required
                    />
                    {errores.titulo && (
                        <span className="error-mensaje">
                            {errores.titulo}
                        </span>
                    )}
                </div>

                <div className="campo-formulario">
                    <label htmlFor="genero">
                        Género
                    </label>

                    <input
                        id="genero"
                        type="text"
                        value={genero}
                        onChange={(e) => {
                            setGenero(e.target.value);
                            setErrores({ ...errores, genero: "" });
                        }}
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
                        onChange={(e) => {
                            setPlataforma(e.target.value);
                            setErrores({ ...errores, plataforma: "" });
                        }}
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
                        Fecha de lanzamiento
                    </label>

                    <input
                        id="lanzamiento"
                        type="date"
                        max={new Date().toISOString().split("T")[0]}
                        value={lanzamiento}
                        onChange={(e) => {
                            setLanzamiento(e.target.value);
                            setErrores({ ...errores, lanzamiento: "" });
                        }}
                        required
                    />
                    {errores.lanzamiento && (
                        <span className="error-mensaje">
                            {errores.lanzamiento}
                        </span>
                    )}
                </div>

                <div className="campo-formulario campo-sinopsis">
                    <label htmlFor="sinopsis">
                        Sinopsis / Descripción
                    </label>

                    <textarea
                        id="sinopsis"
                        value={sinopsis}
                        onChange={(e) => {
                            setSinopsis(e.target.value);
                            setErrores({
                                ...errores,
                                sinopsis: ""
                            });
                        }}
                        placeholder="Escribe una breve descripción del videojuego"
                        minLength="10"
                        maxLength="250"
                        rows="4"
                        required
                    />
                    {errores.sinopsis && (
                        <span className="error-mensaje">
                            {errores.sinopsis}
                        </span>
                    )}

                    <small>
                        {sinopsis.length}/250 caracteres
                    </small>
                </div>

                <div className="campo-formulario">
                    <label htmlFor="calificacion">
                        Calificación de la crítica
                    </label>

                    <input
                        id="calificacion"
                        type="number"
                        min="1"
                        max="100"
                        value={calificacion}
                        onChange={(e) => {
                            setCalificacion(e.target.value);
                            setErrores({ ...errores, calificacion: "" });
                        }}
                        placeholder="Ejemplo: 90"
                        required
                    />
                    {errores.calificacion && (
                        <span className="error-mensaje">
                            {errores.calificacion}
                        </span>
                    )}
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
                        onChange={(e) => {
                            setPrecio(e.target.value);
                            setErrores({ ...errores, precio: "" });
                        }}
                        placeholder="Ejemplo: 59.99"
                        required
                    />
                    {errores.precio && (
                        <span className="error-mensaje">
                            {errores.precio}
                        </span>
                    )}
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
                        onChange={(e) => {
                            setProgreso(e.target.value);
                            setErrores({ ...errores, progreso: "" });
                        }}
                    />
                </div>

                <div className="campo-disponibilidad">
                    <input
                        id="disponible"
                        type="checkbox"
                        checked={disponible}
                        onChange={(e) => {
                            setDisponible(e.target.checked);
                            setErrores({ ...errores, disponible: "" });
                        }}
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