import React, { useEffect, useState } from "react";
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
  searchServices,
  paginateServices,
} from "./services/services.services";

export const Services = () => {
  const [lista, setLista] = useState([]);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [form, setForm] = useState({ id: null, name: "", description: "", price: "" });
  const [error, setError] = useState("");

  const cargar = () => {
    const filtrados = q ? searchServices({ q }) : getAllServices();
    const { items, totalPages } = paginateServices(filtrados, page, pageSize);
    setLista(items);
    // Guarda totalPages si quieres dibujar paginación
    // setTotalPages(totalPages);
  };

  useEffect(() => {
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, page]);

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      if (form.id) {
        updateService(form.id, { name: form.name, description: form.description, price: form.price });
      } else {
        createService({ name: form.name, description: form.description, price: form.price });
      }
      setForm({ id: null, name: "", description: "", price: "" });
      setPage(1);
      cargar();
    } catch (err) {
      setError(err.message || "Error al guardar");
    }
  };

  const onEdit = (s) => setForm({ ...s });
  const onDelete = (id) => {
    if (!confirm("¿Eliminar servicio?")) return;
    try {
      deleteService(id);
      cargar();
    } catch (err) {
      alert(err.message || "No se pudo eliminar");
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Servicios</h1>

      <div className="search-row">
        <div className="col-md-6">
          <input
            className="search-input"
            placeholder="Buscar servicio..."
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
          />
        </div>
      </div>

      <form onSubmit={onSubmit} className="row g-2 mb-3">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Precio"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            min={0}
            step="1000"
            required
          />
        </div>
        <div className="col-md-3 d-flex gap-2">
          <button className="btn btn-primary" type="submit">
            {form.id ? "Actualizar" : "Crear"}
          </button>
          {form.id && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setForm({ id: null, name: "", description: "", price: "" })}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Servicio</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th style={{ width: 160 }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.description}</td>
                <td>${s.price.toLocaleString()}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(s)}>
                    Editar
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(s.id)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
            {lista.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center">Sin resultados</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
