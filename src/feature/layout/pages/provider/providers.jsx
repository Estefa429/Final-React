import React, { useEffect, useState } from "react";
import { getProviders, createProvider, updateProvider, deleteProvider } from "./services/provider.services";
import "./styleProviderTable.css";

export const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [form, setForm] = useState({ name: "", company: "", phone: "" });
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getProviders();
      setProviders(res.data || []);
    } catch (err) {
      console.error("Error cargando proveedores:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateProvider(editing.id, form);
        setEditing(null);
      } else {
        await createProvider(form);
      }
      setForm({ name: "", company: "", phone: "" });
      load();
    } catch (err) {
      console.error("Error guardando proveedor:", err);
    }
  };

  const handleEdit = (p) => {
    setEditing(p);
    setForm({ name: p.name || "", company: p.company || "", phone: p.phone || "" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este proveedor?")) return;
    try {
      await deleteProvider(id);
      load();
    } catch (err) {
      console.error("Error eliminando proveedor:", err);
    }
  };

  const filtered = providers.filter(p =>
    `${p.name} ${p.company} ${p.phone}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h1 className="container mt-4">Proveedores</h1>

      <div className="search-row">
        <input
          className="search-input"
          placeholder="Buscar proveedor..."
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
          placeholder="Compañía"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
          required
        />
        <input
          className="input-inline"
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <button type="submit" className="btn-create">
          {editing ? "Actualizar" : "Crear"}
        </button>
      </form>

      <div className="table-wrap">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Proveedor</th>
              <th>Compañía</th>
              <th>Teléfono</th>
              <th className="col-actions">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className="center">Cargando...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan="5" className="center">No hay proveedores registrados</td></tr>
            ) : (
              filtered.map((p, idx) => (
                <tr key={p.id} className={idx % 2 === 0 ? "row-odd" : ""}>
                  <td>{idx + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.company}</td>
                  <td>{p.phone}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(p.id)}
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
