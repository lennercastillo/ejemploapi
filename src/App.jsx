import React from 'react'
import { useFetch } from './useFetch'
import './App.css'



function App() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users')

  return (
    <div className="App">
    
      <div style={{ marginTop: '60px', padding: '20px' }}>
        <h1>Bienvenido a Mi App</h1>
        <p>Esta es una demostración del componente navbar con sidebar y funcionalidad de login.</p>
        
        {loading && <p>Cargando datos...</p>}
        {error && <p>Error al cargar los datos: {error}</p>}
        {data && (
          <div>
            <h2>Usuarios de ejemplo:</h2>
            <ul>
              {data.slice(0, 10).map(user => (
                <li key={user.id}>{user.name} - {user.email}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App
