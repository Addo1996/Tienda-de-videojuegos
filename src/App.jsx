import { useState } from "react";
import videojuegosData from "./data/videojuegos";
import TablaVideojuegos from "./components/TablaVideojuegos";
import "./App.css";

function App() {
  const [videojuegos] = useState(videojuegosData);

  return (
    <main className="app">

      <section className="encabezado">
        <h1>Tienda de Videojuegos PlayStation</h1>

        <p>
          Catálogo de videojuegos para PlayStation 4 y PlayStation 5.
        </p>
      </section>

      <TablaVideojuegos videojuegos={videojuegos} />

    </main>
  );
}

export default App;