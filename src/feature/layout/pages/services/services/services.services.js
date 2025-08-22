// src/feature/layout/pages/services/services.services.js

// Clave en localStorage para este módulo
const LS_KEY = "app_services_v1";
const LS_KEY_NEXT_ID = "app_services_v1_nextId";

/* ------------------------- utilidades internas ------------------------- */
function read() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(list) {
    localStorage.setItem(LS_KEY, JSON.stringify(list));
}

function getNextId() {
  let nid = Number(localStorage.getItem(LS_KEY_NEXT_ID) || "1");
  localStorage.setItem(LS_KEY_NEXT_ID, String(nid + 1));
  return nid;
}

function setNextId(n) {
  localStorage.setItem(LS_KEY_NEXT_ID, String(n));
}

/* --------------------------- datos de ejemplo -------------------------- */
export function seedServicesIfEmpty() {
  const current = read();
  if (current.length > 0) return;

  const seed = [
    {
      id: 1,
      name: "Maquillaje Profesional",
      description: "Preparación de piel y maquillaje para eventos.",
      price: 80000,
    },
    {
      id: 2,
      name: "Peinado",
      description: "Peinados para ocasiones especiales.",
      price: 60000,
    },
    {
      id: 3,
      name: "Limpieza facial",
      description: "Limpieza y cuidado básico del rostro.",
      price: 50000,
    },
  ];

  write(seed);
  setNextId(4);
}

/* --------------------------------- CRUD -------------------------------- */
export function getAllServices() {
  seedServicesIfEmpty();
  return read();
}

export function getServiceById(id) {
  const list = getAllServices();
  return list.find((s) => String(s.id) === String(id)) || null;
}

export function createService({ name, description, price }) {
  // Validaciones básicas
  if (!name || !name.trim()) {
    throw new Error("El nombre del servicio es obligatorio.");
  }
  const parsedPrice = Number(price);
  if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
    throw new Error("El precio debe ser un número válido (>= 0).");
  }

  const list = getAllServices();
  const duplicated = list.some(
    (s) => s.name.trim().toLowerCase() === name.trim().toLowerCase()
  );
  if (duplicated) {
    throw new Error("Ya existe un servicio con ese nombre.");
  }

  const newService = {
    id: getNextId(),
    name: name.trim(),
    description: (description || "").trim(),
    price: parsedPrice,
  };

  const updated = [...list, newService];
  write(updated);
  return newService;
}

export function updateService(id, changes = {}) {
  const list = getAllServices();
  const idx = list.findIndex((s) => String(s.id) === String(id));
  if (idx === -1) throw new Error("Servicio no encontrado.");

  const current = list[idx];

  // Si cambia el nombre, validar duplicado
  if (
    changes.name &&
    changes.name.trim().toLowerCase() !== current.name.trim().toLowerCase()
  ) {
    const duplicated = list.some(
      (s) =>
        s.id !== current.id &&
        s.name.trim().toLowerCase() === changes.name.trim().toLowerCase()
    );
    if (duplicated) throw new Error("Ya existe otro servicio con ese nombre.");
  }

  // Validar precio si viene
  if (changes.price !== undefined) {
    const parsed = Number(changes.price);
    if (Number.isNaN(parsed) || parsed < 0) {
      throw new Error("El precio debe ser un número válido (>= 0).");
    }
    changes.price = parsed;
  }

  const updatedService = {
    ...current,
    ...("name" in changes ? { name: String(changes.name).trim() } : {}),
    ...("description" in changes
      ? { description: String(changes.description || "").trim() }
      : {}),
    ...("price" in changes ? { price: changes.price } : {}),
  };

  const updated = [...list];
  updated[idx] = updatedService;
  write(updated);
  return updatedService;
}

export function deleteService(id) {
  const list = getAllServices();
  const exists = list.some((s) => String(s.id) === String(id));
  if (!exists) throw new Error("Servicio no encontrado.");
  const updated = list.filter((s) => String(s.id) !== String(id));
  write(updated);
  return true;
}

/* -------------------- helpers de búsqueda y paginación ------------------- */
export function searchServices({ q = "", minPrice = null, maxPrice = null } = {}) {
  const list = getAllServices();
  const query = String(q || "").trim().toLowerCase();

  return list.filter((s) => {
    const matchesText =
      !query ||
      s.name.toLowerCase().includes(query) ||
      (s.description || "").toLowerCase().includes(query);

    const priceOkMin =
      minPrice === null || Number(s.price) >= Number(minPrice);
    const priceOkMax =
      maxPrice === null || Number(s.price) <= Number(maxPrice);

    return matchesText && priceOkMin && priceOkMax;
  });
}

export function paginateServices(list, page = 1, pageSize = 5) {
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: list.slice(start, end),
    total,
    totalPages,
    page: currentPage,
    pageSize,
  };
}

/* --------------------------- util dev (opcional) -------------------------- */
export function clearAllServices() {
  localStorage.removeItem(LS_KEY);
  localStorage.removeItem(LS_KEY_NEXT_ID);
}
