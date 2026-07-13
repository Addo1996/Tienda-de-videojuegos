import "./TablaVideojuegos.css";

function TablaVideojuegos({ videojuegos }) {
    return (
        <div className="tabla-contenedor">
            <table className="tabla-videojuegos">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Género</th>
                        <th>Plataforma</th>
                        <th>Lanzamiento</th>
                        <th>Precio</th>
                        <th>Disponibilidad</th>
                        <th>Progreso</th>
                    </tr>
                </thead>

                <tbody>
                    {videojuegos.map((juego) => (
                        <tr key={juego.id}>
                            <td data-label="Título">{juego.titulo}</td>

                            <td data-label="Género">{juego.genero}</td>

                            <td data-label="Plataforma">{juego.plataforma}</td>

                            <td data-label="Lanzamiento">{juego.lanzamiento}</td>

                            <td data-label="Precio">${juego.precio.toFixed(2)}</td>

                            <td data-label="Disponibilidad">
                                <span className={juego.disponible ? "disponible" : "agotado"}>
                                    {juego.disponible ? "Disponible" : "Agotado"}
                                </span>
                            </td>

                            <td data-label="Progreso">
                                <div className="progreso-contenedor">
                                    <progress
                                        value={juego.progreso}
                                        max="1"
                                        aria-label={`Progreso de descarga de ${juego.titulo}`}
                                    />

                                    <span className="porcentaje" translate="no">
                                        {`${Math.round(juego.progreso * 100)}%`}
                                    </span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaVideojuegos;