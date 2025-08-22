// src/feature/layout/pages/roles/services/roles.services.js
import axios from "axios";

const API_BASE_URL = "https://68a6785e639c6a54e99ed2aa.mockapi.io";
const RESOURCE = "rol";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const getRoles = async () => {
  const res = await api.get(`/${RESOURCE}`);
  return res.data; // 👈 devolver directamente los datos
};

export const createRole = async (role) => {
  const res = await api.post(`/${RESOURCE}`, role);
  return res.data;
};

export const updateRole = async (id, role) => {
  const res = await api.put(`/${RESOURCE}/${id}`, role);
  return res.data;
};

export const deleteRole = async (id) => {
  const res = await api.delete(`/${RESOURCE}/${id}`);
  return res.data;
};
