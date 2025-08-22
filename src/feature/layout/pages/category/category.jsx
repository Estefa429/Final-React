// src/feature/layout/pages/category/category.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  seedCategoriesIfEmpty,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "./services/categories.services";

export const Category = () => {
  // Estado principal
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);
  const [alert, setAlert] = useState({ show: false, type: "success", msg: "" });

  // Cargar/sembrar al montar
  useEffect(() => {
    const data = seedCategoriesIfEmpty();
    setCategories(data);
  }, []);

  // Filtro por nombre
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(term));
  }, [categories, search]);

  // Helpers
  const showAlert = (type, msg) => {
    setAlert({ show: true, type, msg });
    setTimeout(() => setAlert((a) => ({ ...a, show: false })), 2500);
  };

  const reload = () => setCategories(getCategories());

  const isDuplicateName = (name) => {
    const n = name.trim().toLowerCase();
    return categories.some(
      (c) => c.name.trim().toLowerCase() === n && c.id !== editingId
    );
  };

  // Handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name?.trim();

    if (!name) {
      showAlert("danger", "El nombre es obligatorio.");
      return;
    }
    if (isDuplicateName(name)) {
      showAlert("warning", "Ya existe una categoría con ese nombre.");
      return;
    }

    if (editingId) {
      const updated = updateCategory(editingId, { name });
      if (updated) {
        showAlert("success", "Categoría actualizada correctamente.");
        reload();
        handleReset();
      } else {
        showAlert("danger", "No se pudo actualizar la categoría.");
      }
    } else {
      createCategory({ name });
      showAlert("success", "Categoría creada correctamente.");
      reload();
      handleReset();
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat.id);
    setForm({ name: cat.name });
  };

  const handleDelete = (id) => {
    if (!window.confirm("¿Eliminar esta categoría?")) return;
    deleteCategory(id);
    reload();
    showAlert("info", "Categoría eliminada.");
    if (editingId === id) handleReset();
  };

  const handleReset = () => {
    setEditingId(null);
    setForm({ name: "" });
  };

  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h1 className="m-0">Categorías</h1>
        <div className="ms-3" style={{ minWidth: 280 }}>
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Alertas */}
      {alert.show && (
        <div className={`alert alert-${alert.type}`} role="alert">
          {alert.msg}
        </div>
      )}

      <div className="row g-4">
        {/* Formulario */}
        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-header">
              <b>{editingId ? "Editar categoría" : "Nueva categoría"}</b>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className="form-control"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ej: Maquillaje"
                  />
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    {editingId ? "Guardar cambios" : "Crear"}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn btn-outline-secondary"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header d-flex justify-content-between align-items-center">
              <b>Listado</b>
              <span className="text-muted">
                {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: "60%" }}>Nombre</th>
                    <th style={{ width: "40%" }} className="text-end">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="2" className="text-center py-4">
                        No hay categorías para mostrar.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((cat) => (
                      <tr key={cat.id}>
                        <td>{cat.name}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() => handleEdit(cat)}
                          >
                            Editar
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(cat.id)}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
