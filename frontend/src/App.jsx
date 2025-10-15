import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API de Pokémon - obtiene los primeros 20 pokémon
  const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=20';

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al obtener los usuarios');
        }
        return response.json();
      })
      .then(data => {
        // La API de Pokémon devuelve los datos en data.results
        // Transformamos para que tenga id, nombre, email
        const pokemonTransformados = data.results.map((pokemon, index) => ({
          id: index + 1,
          nombre: pokemon.name,
          email: `${pokemon.name}@pokemon.com`
        }));
        setUsuarios(pokemonTransformados);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loading">Cargando usuarios...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="App">
      <h1>Lista de Usuarios</h1>
      <p className="subtitle">Total de usuarios: {usuarios.length}</p>
      
      <table className="tabla-usuarios">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(usuario => (
            <tr key={usuario.id}>
              <td>{usuario.id}</td>
              <td>{usuario.nombre}</td>
              <td>{usuario.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;