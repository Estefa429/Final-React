import React, { useEffect, useState } from "react";
import { productsService } from "./services/products.services";

export const Products = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ id: null, name: "", price: "", category: "", imageUrl: "" });
  const [editing, setEditing] = useState(false);

  const loadProducts = () => setProducts(productsService.getAll());

  useEffect(() => {
    loadProducts(); // lee desde localStorage (persistente)
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (editing) {
        productsService.update(form.id, form);
      } else {
        productsService.create(form);
      }
      setForm({ id: null, name: "", price: "", category: "", imageUrl: "" });
      setEditing(false);
      loadProducts();
    } catch (err) {
      alert(err.message || "Error al guardar");
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Eliminar este producto?")) {
      productsService.remove(id);
      loadProducts();
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-3">Productos</h1>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-2">
          <div className="col-md-3">
            <input name="name" className="form-control" placeholder="Nombre"
              value={form.name} onChange={handleChange} />
          </div>
          <div className="col-md-2">
            <input name="price" type="number" className="form-control" placeholder="Precio"
              value={form.price} onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="category" className="form-control" placeholder="Categoría"
              value={form.category} onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="imageUrl" className="form-control" placeholder="URL Imagen"
              value={form.imageUrl} onChange={handleChange} />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-primary w-100">
              {editing ? "Actualizar" : "Crear"}
            </button>
          </div>
        </div>
      </form>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Imagen</th><th>Nombre</th><th>Precio</th><th>Categoría</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.length ? products.map((p) => (
            <tr key={p.id}>
              <td>{p.imageUrl ? <img src={p.imageUrl} alt={p.name} width="50" /> : "—"}</td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.category}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(p)}>Editar</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          )) : (
            <tr><td colSpan="5" className="text-center">No hay productos</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
