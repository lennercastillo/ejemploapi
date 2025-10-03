import React, { useState } from 'react';
import './navbar.css';

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

  const handleLogin = () => {
    setShowLoginModal(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setProfileDropdownOpen(false);
  };

  const handleManageAccount = () => {
    // Aquí puedes agregar la lógica para administrar la cuenta
    console.log('Administrar cuenta');
    setProfileDropdownOpen(false);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Simular login exitoso
    const mockUser = {
      name: 'Usuario Ejemplo',
      email: 'usuario@ejemplo.com',
      avatar: 'https://via.placeholder.com/40x40/007bff/ffffff?text=U'
    };
    setUser(mockUser);
    setIsLoggedIn(true);
    setShowLoginModal(false);
  };

  return (
    <>
      {/* Navbar Principal */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* Botón del menú hamburguesa */}
          <button className="menu-toggle" onClick={toggleSidebar}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Logo o título */}
          <div className="navbar-brand">
            <h3>Mi App</h3>
          </div>

          {/* Enlaces de navegación */}
          <div className="navbar-links">
            <a href="#home">Inicio</a>
            <a href="#about">Acerca de</a>
            <a href="#services">Servicios</a>
            <a href="#contact">Contacto</a>
          </div>

          {/* Perfil de usuario */}
          <div className="navbar-profile">
            {isLoggedIn ? (
              <div className="profile-container">
                <button 
                  className="profile-button" 
                  onClick={toggleProfileDropdown}
                >
                  <img 
                    src={user?.avatar || 'https://via.placeholder.com/40x40/007bff/ffffff?text=U'} 
                    alt="Perfil" 
                    className="profile-avatar"
                  />
                </button>
                
                {profileDropdownOpen && (
                  <div className="profile-dropdown">
                    <div className="profile-info">
                      <p className="profile-name">{user?.name}</p>
                      <p className="profile-email">{user?.email}</p>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button 
                      className="dropdown-item" 
                      onClick={handleManageAccount}
                    >
                      Administrar cuenta
                    </button>
                    <button 
                      className="dropdown-item logout" 
                      onClick={handleLogout}
                    >
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="login-button" onClick={handleLogin}>
                Iniciar sesión
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Menú</h3>
          <button className="close-sidebar" onClick={toggleSidebar}>
            ×
          </button>
        </div>
        <div className="sidebar-content">
          <a href="#dashboard" className="sidebar-link">
            <span>📊</span> Dashboard
          </a>
          <a href="#users" className="sidebar-link">
            <span>👥</span> Usuarios
          </a>
          <a href="#products" className="sidebar-link">
            <span>📦</span> Productos
          </a>
          <a href="#orders" className="sidebar-link">
            <span>📋</span> Pedidos
          </a>
          <a href="#settings" className="sidebar-link">
            <span>⚙️</span> Configuración
          </a>
        </div>
      </div>

      {/* Overlay para cerrar sidebar en móvil */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}

      {/* Modal de Login */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Iniciar Sesión</h2>
              <button 
                className="close-modal" 
                onClick={() => setShowLoginModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleLoginSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  placeholder="tu@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="password">Contraseña:</label>
                <input 
                  type="password" 
                  id="password" 
                  required 
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" className="submit-button">
                Iniciar Sesión
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;