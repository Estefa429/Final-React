import React from "react";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  // Revisar si hay token guardado
  const token = localStorage.getItem("token");

  // Si no hay token, redirige al login
  if (!token || token === "null" || token === "undefined") {
    return <Navigate to="/login" replace />;
  }

  // Si sí hay token, muestra el contenido protegido
  return children;
};
