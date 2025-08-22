// src/services/categories.services.js

const STORAGE_KEY = "categories";

// ---- Utilidades internas ----
const save = (list) => localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
const load = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Semilla inicial si está vacío (coincide con las de tu landing)
export const seedCategoriesIfEmpty = () => {
  const current = load();
  if (current.length === 0) {
    const seeded = [
      { id: "cat-1", name: "Maquillaje" },
      { id: "cat-2", name: "Cuidado Capilar" },
      { id: "cat-3", name: "Brochas y Esponjas" },
      { id: "cat-4", name: "Accesorios" },
    ];
    save(seeded);
    return seeded;
  }
  return current;
};

// ---- CRUD público ----
export const getCategories = () => load();

export const getCategoryById = (id) => load().find((c) => c.id === id) || null;

export const createCategory = ({ name }) => {
  const list = load();
  const newCategory = {
    id: Date.now().toString(),
    name: name?.trim(),
  };
  list.push(newCategory);
  save(list);
  return newCategory;
};

export const updateCategory = (id, { name }) => {
  const list = load();
  const idx = list.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], name: name?.trim() };
  save(list);
  return list[idx];
};

export const deleteCategory = (id) => {
  const list = load().filter((c) => c.id !== id);
  save(list);
  return true;
};

