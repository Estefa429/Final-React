import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProvider } from "../../../layout/pages/provider/services/provider.services";
import "./styleProvider.css";

export const RegisterProvider = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    document: "",
    company: "",
    role: "proveedor", // fijo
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
      await createProvider(formData);
      alert("✅ Proveedor registrado con éxito");
      navigate("/");
    } catch (error) {
      console.error("Error al registrar proveedor:", error);
    }
  };

  return (
    <div className="register-container">
      <div className="register-image">
        <img
          src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/d827fbbd-51e5-4ae8-831a-e08e597548e3___f1ef3325a36b9655476d2828eadede40.jpg"
          alt="Proveedor"
        />
      </div>

      <div className="register-form">
        <div className="mb-4 text-start">
          <button className="btn btn-outline-secondary" onClick={handleBack}>
            ← Volver a la página principal
          </button>
        </div>

        <h2 className="text-center">Registro de Proveedor</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del proveedor</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ingresa el nombre"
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
              placeholder="Ingresa el correo"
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
              placeholder="Ingresa el teléfono"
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
              placeholder="Ingresa el documento"
              required
            />
          </div>

          <div className="form-group">
            <label>Compañía</label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Ingresa la empresa"
              required
            />
          </div>

          <button type="submit" className="btn-submit">
            Registrar Proveedor
          </button>
        </form>
      </div>
    </div>
  );
};
