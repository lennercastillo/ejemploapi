import React, { useState } from 'react'
import './navbar.css'

function Navbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [loginError, setLoginError] = useState('')

  const toggleSidebar = () => {
    if (isLoggedIn) {
      setIsSidebarOpen(!isSidebarOpen)
    }
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setLoginError('')
    const formData = new FormData(e.target)
    const username = formData.get('username')
    const password = formData.get('password')
    
    // Validación básica
    if (!username || !password) {
      setLoginError('Por favor complete todos los campos')
      return
    }
    
    // Simular autenticación (en un sistema real esto sería una llamada a la API)
    if (username === 'admin' && password === 'admin123') {
      setUser({ name: 'Administrador', email: 'admin@sistema.com', role: 'Administrador' })
      setIsLoggedIn(true)
      // Guardar en localStorage para persistencia
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify({ name: 'Administrador', email: 'admin@sistema.com', role: 'Administrador' }))
    } else {
      setLoginError('Usuario o contraseña incorrectos')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
    setIsSidebarOpen(false)
    // Limpiar localStorage
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('user')
  }

  // Verificar si hay una sesión guardada al cargar el componente
  React.useEffect(() => {
    const savedLogin = localStorage.getItem('isLoggedIn')
    const savedUser = localStorage.getItem('user')
    
    if (savedLogin === 'true' && savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setIsLoggedIn(true)
      } catch (error) {
        // Si hay error al parsear, limpiar el localStorage
        localStorage.removeItem('isLoggedIn')
        localStorage.removeItem('user')
      }
    }
  }, [])

  // Si no está logueado, mostrar solo la pantalla de login
  if (!isLoggedIn) {
    return (
      <div className="login-screen">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <div className="login-icon">🔐</div>
              <h2>Acceso al Sistema</h2>
            </div>
            
            <form className="login-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="username">Usuario</label>
                <input 
                  type="text" 
                  id="username" 
                  name="username" 
                  placeholder="Ingrese su usuario"
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input 
                  type="password" 
                  id="password" 
                  name="password" 
                  placeholder="Ingrese su contraseña"
                  required 
                />
              </div>

              {loginError && (
                <div className="login-error">
                  {loginError}
                </div>
              )}
              
              <button type="submit" className="login-submit">
                Iniciar Sesión
              </button>
            </form>
            
            <div className="login-footer">
              <p>Sistema de Administración v2.0</p>
              <div className="login-credentials">
                <small>Usuario: admin | Contraseña: admin123</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Si está logueado, mostrar el sistema completo
  return (
    <>
      {/* Navbar Principal */}
      <nav className="system-navbar">
        <div className="navbar-container">
          {/* Botón hamburguesa - solo visible cuando está logueado */}
          <button className="hamburger-btn" onClick={toggleSidebar}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Logo del Sistema */}
          <div className="system-brand">
            <div className="brand-icon">⚙️</div>
            <h1>Sistema Admin</h1>
          </div>

          {/* Área de usuario */}
          <div className="user-area">
            <div className="user-profile">
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              <button className="logout-btn" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar/Drawer */}
      <div className={`system-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Menú Principal</h3>
          <button className="close-sidebar" onClick={closeSidebar}>
            ✕
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h4>Dashboard</h4>
            <a href="#" className="nav-item">
              <span className="nav-icon">📊</span>
              Panel Principal
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">📈</span>
              Estadísticas
            </a>
          </div>

          <div className="nav-section">
            <h4>Gestión</h4>
            <a href="#" className="nav-item">
              <span className="nav-icon">👥</span>
              Usuarios
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">📋</span>
              Reportes
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">⚙️</span>
              Configuración
            </a>
          </div>

          <div className="nav-section">
            <h4>Sistema</h4>
            <a href="#" className="nav-item">
              <span className="nav-icon">🔧</span>
              Mantenimiento
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">📝</span>
              Logs
            </a>
            <a href="#" className="nav-item">
              <span className="nav-icon">🔒</span>
              Seguridad
            </a>
          </div>
        </nav>
      </div>

      {/* Overlay para cerrar sidebar */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      {/* Contenido principal del sistema */}
      <div className="system-content">
        <div className="content-header">
          <h2>Bienvenido al Sistema de Administración</h2>
          <p>Panel de control principal del sistema</p>
        </div>
        
        <div className="dashboard-cards">
          <div className="dashboard-card">
            <div className="card-icon">📊</div>
            <h3>Estadísticas</h3>
            <p>Ver métricas del sistema</p>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Usuarios</h3>
            <p>Gestionar usuarios del sistema</p>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">📋</div>
            <h3>Reportes</h3>
            <p>Generar reportes y análisis</p>
          </div>
          
          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>Configuración</h3>
            <p>Ajustes del sistema</p>
          </div>
        </div>
      </div>
    </>
  )
}

