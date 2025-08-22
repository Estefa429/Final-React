// src/feature/layout/pages/products/services/products.services.js

/**
 * Servicio de Productos (sin API) usando localStorage.
 * Persisten aunque recargues la página.
 *
 * Estructura de cada producto:
 * { id: number, name: string, price: number, category: string, imageUrl: string }
 */

const STORAGE_KEY = "products";

/** Semilla inicial (solo se guarda si no hay nada en localStorage) */
const initialSeed = [
  {
    id: 1,
    name: "Paleta de Rubores Glamblack",
    price: 44000,
    category: "Maquillaje",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27225.jpg?v=1743916115&width=700",
  },
  {
    id: 2,
    name: "Papel de Arroz Matificante",
    price: 45000,
    category: "Accesorios",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/EC_ATENEA_FEB25_4366.jpg?v=1743915843&width=700",
  },
  {
    id: 3,
    name: "Bronzer Cremoso en Barra Collection",
    price: 20000,
    category: "Maquillaje",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/STICKS-13.webp?v=1749580991&width=700",
  },
  {
    id: 4,
    name: "Encrespador Basic",
    price: 10600,
    category: "Accesorios",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/EcommerceAteneaJunio3277.jpg?v=1743915952&width=700",
  },
  {
    id: 5,
    name: "Mini Sponge Trio",
    price: 10000,
    category: "Brochas y Esponjas",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/Atenea-Ecommerce-Enero10027-1080.jpg?v=1743916056&width=700",
  },
  {
    id: 6,
    name: "Kit de Brochas Scarlet Rostro X9 Pcs",
    price: 180000,
    category: "Brochas y Esponjas",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/AteneaMayoEcommerce0633.jpg?v=1743915970&width=700",
  },
  {
    id: 7,
    name: "Polvo Suelto Bakery Pequeño",
    price: 22000,
    category: "Maquillaje",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/POLVO_SUELTO_TRASLUCIDO_Mesa_de_trabajo_1_copia.webp?v=1743916117&width=700",
  },
  {
    id: 8,
    name: "Kit de Brochas Naked",
    price: 150000,
    category: "Brochas y Esponjas",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/AteneaMayoEcommerce0687_caa53e50-b7fd-4ab0-9cb8-38773d3bf146.jpg?v=1743915963&width=700",
  },
  {
    id: 9,
    name: "Mascarilla Hidratante",
    price: 13000,
    category: "Cuidado Capilar",
    imageUrl:
      "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27043.jpg?v=1743916079&width=700",
  },
];

/* Helpers de lectura/escritura */
function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* Inicializa con semilla si está vacío */
function seedDefaults() {
  const current = read();
  if (!current || current.length === 0) {
    write(initialSeed);
  }
}

/* CRUD */
function getAll() {
  return read();
}

function getById(id) {
  return read().find((p) => p.id === Number(id)) || null;
}

function create({ name, price, category, imageUrl }) {
  if (!name || !price || !category) {
    throw new Error("name, price y category son obligatorios");
  }

  const all = read();
  const newItem = {
    id: Date.now(),
    name,
    price: Number(price),
    category,
    imageUrl: imageUrl || "",
  };
  all.push(newItem);
  write(all);
  return newItem;
}

function update(id, updates) {
  const all = read();
  const index = all.findIndex((p) => p.id === Number(id));
  if (index === -1) throw new Error("Producto no encontrado");

  all[index] = {
    ...all[index],
    ...updates,
    id: Number(id),
    price:
      updates.price !== undefined ? Number(updates.price) : all[index].price,
  };
  write(all);
  return all[index];
}

function remove(id) {
  const all = read();
  const filtered = all.filter((p) => p.id !== Number(id));
  write(filtered);
  return true;
}



seedDefaults();

export const productsService = {
  getAll,
  getById,
  create,
  update,
  remove,
};
