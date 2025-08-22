import axios from "axios";

// 🔹 OJO: sin espacios antes o después de la URL
const API_BASE_URL = "https://68a4f3fe2a3deed2960c138f.mockapi.io";
const RESOURCE = "clients";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getClients = () => api.get(`/${RESOURCE}`);
export const createClient = (client) => api.post(`/${RESOURCE}`, client);
export const updateClient = (id, client) => api.put(`/${RESOURCE}/${id}`, client);
export const deleteClient = (id) => api.delete(`/${RESOURCE}/${id}`);
