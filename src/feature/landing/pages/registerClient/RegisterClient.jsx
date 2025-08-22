import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "../../../layout/pages/clients/services/clients.services";
import "./styleClients.css";

export const RegisterClient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    document: "",
    role: "cliente", // se asigna automático
  });

  const handleBack = () => {
    navigate("/");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createClient(formData);
      alert("✅ Cliente registrado con éxito");
      navigate("/"); // después del registro vuelve al inicio
    } catch (error) {
      console.error("Error al registrar cliente:", error);
    }
  };

  return (
    <div className="register-container">
      <div className="register-image">
        <img
          src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/d827fbbd-51e5-4ae8-831a-e08e597548e3___f1ef3325a36b9655476d2828eadede40.jpg"
          alt="Cliente"
        />
      </div>

      <div className="register-form">
        <div className="mb-4 text-start">
          <button className="btn btn-outline-secondary" onClick={handleBack}>
            ← Volver a la página principal
          </button>
        </div>

        <h2 className="text-center">Registro de Cliente</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre completo</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ingresa tu nombre"
              required
            />
          </div>

          <div className="form-group">
            <label>Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Ingresa tu correo"
              required
            />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Ingresa tu teléfono"
              required
            />
          </div>

          <div className="form-group">
            <label>Número de documento</label>
            <input
              type="text"
              name="document"
              value={formData.document}
              onChange={handleChange}
              placeholder="Ingresa tu documento"
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Registrar Cliente
          </button>
        </form>
      </div>
    </div>
  );
};
