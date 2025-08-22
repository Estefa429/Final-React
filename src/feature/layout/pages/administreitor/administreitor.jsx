// src/feature/layout/pages/administreitor/administreitor.jsx
import React, { useState } from "react";

export const Administreitor = () => {
  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      name: "Estefania",
      email: "estefa@gmail.com",
      phone: "3217764866",
      role: "Administrador",
    },
  ]);

  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    phone: "",
    role: "",
  });

  // Manejar cambios del formulario
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Crear o actualizar
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.role) {
      alert("Por favor llena todos los campos");
      return;
    }

    if (form.id) {
      // Actualizar
      setUsuarios(
        usuarios.map((u) => (u.id === form.id ? { ...form } : u))
      );
    } else {
      // Crear
      setUsuarios([...usuarios, { ...form, id: Date.now() }]);
    }

    setForm({ id: null, name: "", email: "", phone: "", role: "" });
  };

  // Editar
  const handleEdit = (usuario) => {
    setForm(usuario);
  };

  // Eliminar
  const handleDelete = (id) => {
    setUsuarios(usuarios.filter((u) => u.id !== id));
  };

  return (
    <div className="container mt-4">
      <h1>Administrador</h1>

      {/* Formulario */}
      <form className="row g-3 mt-3" onSubmit={handleSubmit}>
        <div className="col-md-3">
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-3">
          <input
            type="email"
            name="email"
            placeholder="Correo"
            value={form.email}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="phone"
            placeholder="Teléfono"
            value={form.phone}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="role"
            placeholder="Rol"
            value={form.role}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2 d-flex">
          <button type="submit" className="btn btn-primary">
            {form.id ? "Actualizar" : "Crear"}
          </button>
        </div>
      </form>

      {/* Tabla */}
      <table className="table table-striped mt-4">
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.length > 0 ? (
            usuarios.map((usuario, index) => (
              <tr key={usuario.id}>
                <th scope="row">{index + 1}</th>
                <td>{usuario.name}</td>
                <td>{usuario.email}</td>
                <td>{usuario.phone}</td>
                <td>{usuario.role}</td>
                <td>
                  <button
                    onClick={() => handleEdit(usuario)}
                    className="btn btn-sm btn-outline-primary me-2"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(usuario.id)}
                    className="btn btn-danger btn-sm"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No hay usuarios
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
