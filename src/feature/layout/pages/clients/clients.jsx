// src/feature/layout/pages/clients/Clients.jsx
import React, { useEffect, useState } from "react";
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from "./services/clients.services";
import "./styleClientTable.css";

export const Clients = () => {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    document: "",
    role: "cliente",
  });
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getClients();
      const data = res && res.data ? res.data : res;
      setClients(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error cargando clientes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.document.trim()) {
      alert("Completa todos los campos requeridos.");
      return false;
    }
    const re = /\S+@\S+\.\S+/;
    if (!re.test(form.email)) {
      alert("Ingresa un email válido.");
      return false;
    }
    if (!/^\+?\d{6,15}$/.test(form.phone)) {
      alert("Ingresa un teléfono válido.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (editing) {
        await updateClient(editing.id, {
          name: form.name,
          email: form.email,
          phone: form.phone,
          document: form.document,
        });
        setEditing(null);
      } else {
        await createClient(form);
      }
      setForm({ name: "", email: "", phone: "", document: "", role: "cliente" });
      load();
    } catch (err) {
      console.error("Error guardando cliente:", err);
      alert("Ocurrió un error al guardar. Revisa la consola.");
    }
  };

  const handleEdit = (c) => {
    setEditing(c);
    setForm({
      name: c.name || "",
      email: c.email || "",
      phone: c.phone || "",
      document: c.document || "",
      role: c.role || "cliente",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este cliente?")) return;
    try {
      await deleteClient(id);
      load();
    } catch (err) {
      console.error("Error eliminando cliente:", err);
      alert("No se pudo eliminar. Revisa la consola.");
    }
  };

  const filtered = clients.filter((c) =>
    `${c.name} ${c.email} ${c.phone} ${c.document} ${c.role}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h1 className="container mt-3">Clientes</h1>

      <div className="search-row">
        <input
          className="search-input"
          placeholder="Buscar cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <form className="create-row" onSubmit={handleSubmit}>
        <input
          className="input-inline"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="input-inline"
          placeholder="Correo"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="input-inline"
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <input
          className="input-inline"
          placeholder="Documento"
          value={form.document}
          onChange={(e) => setForm({ ...form, document: e.target.value })}
          required
        />

        <button type="submit" className="btn-create">
          {editing ? "Actualizar" : "Crear"}
        </button>
        {editing && (
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setEditing(null);
              setForm({ name: "", email: "", phone: "", document: "", role: "cliente" });
            }}
          >
            Cancelar
          </button>
        )}
      </form>

      <div className="table table-striped align-middle">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Documento</th>
              <th>Rol</th>
              <th className="col-actions">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="center">
                  Cargando...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="7" className="center">
                  No hay clientes registrados
                </td>
              </tr>
            ) : (
              filtered.map((c, idx) => (
                <tr key={c.id} className={idx % 2 === 0 ? "row-odd" : ""}>
                  <td>{idx + 1}</td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.document}</td>
                  <td>{c.role}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(c)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(c.id)}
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
  );
};
