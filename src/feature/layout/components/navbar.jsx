import React from 'react';
import { useNavigate } from 'react-router-dom';
import './navbar.css';

export const Navbar = () => {
  const navigate = useNavigate();

  const handleSalir = () => {
    // Borrar token para cerrar sesión real
    localStorage.removeItem("token");

    // Redirigir al login (o a home si así lo quieres)
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar__user">
        <img
          src="https://cdn-icons-png.flaticon.com/128/15181/15181517.png"
          alt="Usuario"
          className="navbar__avatar"
        />
        <h3>Estefa</h3>
      </div>

      <button className="navbar__logout" onClick={handleSalir}>
        <ion-icon name="log-out-outline"></ion-icon> Salir
      </button>
    </nav>
  );
};
