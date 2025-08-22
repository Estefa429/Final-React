// src/feature/layout/pages/roles/roles.jsx
import React, { useEffect, useMemo, useState } from "react";
import { getRoles, createRole, updateRole, deleteRole } from "./services/roles.services";
import "./style.css";

export const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", rol: "" });
  const [editing, setEditing] = useState(null);

  const ROL_OPTIONS = ["administrador", "cliente", "proveedor"];

  const loadRoles = async () => {
    setLoading(true);
    try {
      const data = await getRoles();
      setRoles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error cargando roles:", err);
      alert("Error al cargar roles desde la API.");
      setRoles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoles();
  }, []);

  const validate = (creating = true) => {
    if (!form.name.trim()) {
      alert("El nombre es obligatorio.");
      return false;
    }
    if (creating && !form.rol.trim()) {
      alert("El rol es obligatorio.");
      return false;
    }
    if (creating) {
      const exists = roles.some(
        (r) =>
          r.name.trim().toLowerCase() === form.name.trim().toLowerCase() &&
          r.rol.trim().toLowerCase() === form.rol.trim().toLowerCase()
      );
      if (exists) {
        alert("Ya existe un registro con el mismo nombre y rol.");
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        if (!validate(false)) return;
        const payload = { ...editing, name: form.name };
        await updateRole(editing.id, payload);
        setEditing(null);
      } else {
        if (!validate(true)) return;
        await createRole({ name: form.name.trim(), rol: form.rol.trim() });
      }
      setForm({ name: "", rol: "" });
      loadRoles();
    } catch (err) {
      console.error("Error guardando rol:", err);
      alert("No se pudo guardar el rol. Revisa la consola.");
    }
  };

  const handleEdit = (role) => {
    setEditing(role);
    setForm({ name: role.name, rol: role.rol });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancel = () => {
    setEditing(null);
    setForm({ name: "", rol: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este rol?")) return;
    try {
      await deleteRole(id);
      loadRoles();
    } catch (err) {
      console.error("Error eliminando rol:", err);
      alert("No se pudo eliminar el rol. Revisa la consola.");
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return roles;
    return roles.filter((r) =>
      `${r.name} ${r.rol}`.toLowerCase().includes(q)
    );
  }, [roles, search]);

  return (
    <div className="container mt-4">
      <h1>Roles</h1>

      {/* Buscador */}
      <input
        className="roles-search"
        placeholder="Buscar por nombre o rol..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="roles-form">
        <input
          placeholder="Nombre de la persona"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="roles-input"
          required
        />

        <select
          value={form.rol}
          onChange={(e) => setForm({ ...form, rol: e.target.value })}
          disabled={!!editing}
          required={!editing}
          className="roles-select"
        >
          <option value="" disabled>
            {editing ? "Rol (bloqueado en edición)" : "Seleccionar rol"}
          </option>
          {ROL_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt.charAt(0).toUpperCase() + opt.slice(1)}
            </option>
          ))}
        </select>

        <button type="submit" className="roles-btn roles-btn-primary">
          {editing ? "Actualizar" : "Crear"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={handleCancel}
            className="roles-btn roles-btn-secondary"
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Tabla */}
      <table className="table table-striped align-middle">
        <thead>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Rol</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                Cargando...
              </td>
            </tr>
          ) : filtered.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No hay registros
              </td>
            </tr>
          ) : (
            filtered.map((r, idx) => (
              <tr key={r.id}>
                <td>{idx + 1}</td>
                <td>{r.name}</td>
                <td>{r.rol}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEdit(r)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(r.id)}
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
  );
};
