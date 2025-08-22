import React from "react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-light shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        {/* Logo */}
        <Link to="/" className="navbar-brand fw-bold text-primary fs-4 d-flex align-items-center">
          <img
            src="https://uspto.report/TM/88607353/mark"
            alt="Logo"
            className="logo-img"
          />
        </Link>

        {/* Botones */}
        <div className="d-flex gap-2">
  <Link to="/registerProvider" className="btn btn-outline-primary rounded-pill px-3 small-btn">
    Registrarse como Proveedor
  </Link>
  <Link to="/registerClient" className="btn btn-outline-success rounded-pill px-3 small-btn">
    Registrarse como Cliente
  </Link>
  <Link to="/login" className="btn btn-primary rounded-pill px-3 small-btn">
    Iniciar Sesión
  </Link>
</div>

      </div>
    </nav>
  );
};
