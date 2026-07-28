// ===============================
// IMPORTACIÓN DE ESTILOS
// ===============================
import "./TablaVideojuegos.css";

// ===============================
// COMPONENTE TABLA
// Muestra los videojuegos y permite
// editarlos o eliminarlos.
// ===============================
function TablaVideojuegos({
    videojuegos,
    onEliminar,
    onEditar
}) {
    return (
        <div className="tabla-contenedor">
            <table className="tabla-videojuegos">

                {/* ===============================
                    ENCABEZADO DE LA TABLA
                =============================== */}
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Género</th>
                        <th>Plataforma</th>
                        <th>Lanzamiento</th>
                        <th>Sinopsis</th>
                        <th>Calificación</th>
                        <th>Precio</th>
                        <th>Disponibilidad</th>
                        <th>Progreso</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                {/* ===============================
                    CONTENIDO DE LA TABLA
                =============================== */}
                <tbody>
                    {videojuegos.map((juego) => (
                        <tr key={juego.id}>
                            <td data-label="Título">
                                {juego.titulo}
                            </td>

                            <td data-label="Género">
                                {juego.genero}
                            </td>

                            <td data-label="Plataforma">
                                {juego.plataforma}
                            </td>

                            <td data-label="Lanzamiento">
                                {juego.lanzamiento}
                            </td>

                            <td data-label="Sinopsis">
                                {juego.sinopsis || "Sin descripción"}
                            </td>

                            <td data-label="Calificación">
                                {juego.calificacion
                                    ? `${juego.calificacion}/100`
                                    : "Sin calificación"}
                            </td>

                            <td data-label="Precio">
                                ${juego.precio.toFixed(2)}
                            </td>

                            <td data-label="Disponibilidad">
                                <span
                                    className={
                                        juego.disponible
                                            ? "disponible"
                                            : "agotado"
                                    }
                                >
                                    {juego.disponible
                                        ? "Disponible"
                                        : "Agotado"}
                                </span>
                            </td>

                            <td data-label="Progreso">
                                <div className="progreso-contenedor">
                                    <progress
                                        value={juego.progreso}
                                        max="1"
                                        aria-label={`Progreso de descarga de ${juego.titulo}`}
                                    />

                                    <span
                                        className="porcentaje"
                                        translate="no"
                                    >
                                        {`${Math.round(
                                            juego.progreso * 100
                                        )}%`}
                                    </span>
                                </div>
                            </td>

                            <td data-label="Acciones">
                                <div className="acciones-tabla">

                                    <button
                                        type="button"
                                        className="boton-editar"
                                        onClick={() => onEditar(juego)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        className="boton-eliminar"
                                        onClick={() =>
                                            onEliminar(juego.id)
                                        }
                                    >
                                        Eliminar
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

// ===============================
// EXPORTACIÓN
// ===============================
export default TablaVideojuegos;