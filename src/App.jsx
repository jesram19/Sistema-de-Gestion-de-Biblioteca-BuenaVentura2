import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [libros, setLibros] = useState([]);

  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [anio, setAnio] = useState("");

  useEffect(() => {
    const librosGuardados = localStorage.getItem("libros");
    if (librosGuardados) {
      setLibros(JSON.parse(librosGuardados));
    }
  }, []);

  // Función para agregar un nuevo libro a la lista
  const agregarLibro = () => {
    const nuevoLibro = {
      id: Date.now(),
      titulo,
      autor,
      anio,
    };
    const nuevaLista = [...libros, nuevoLibro];
    setLibros(nuevaLista);
    localStorage.setItem("libros", JSON.stringify(nuevaLista));
    setTitulo("");
    setAutor("");
    setAnio("");
  };

  // Función para eliminar un libro de la lista
  const eliminarLibro = (id) => {
    const nuevaLista = libros.filter((libro) => libro.id !== id);
    setLibros(nuevaLista);
    localStorage.setItem("libros", JSON.stringify(nuevaLista));
  };

  return (
    <div>
      <h1>Gestión de Libros</h1>
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <input
        type="text"
        placeholder="Autor"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
      />
      <input
        type="number"
        placeholder="Año de Publicación"
        value={anio}
        onChange={(e) => setAnio(e.target.value)}
      />
      <button onClick={agregarLibro}>Agregar Libro</button>
      <ul>
        {/* Lee la lista de libros y los muestra */}
        {libros.map((libro) => (
          <li key={libro.id}>
            {libro.titulo} - {libro.autor} ({libro.anio})
            <button onClick={() => eliminarLibro(libro.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default App;