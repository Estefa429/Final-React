import axios from "axios";


const API_BASE_URL = "https://68a4f3fe2a3deed2960c138f.mockapi.io";
const RESOURCE = "provider";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});


export const getProviders = () => api.get(`/${RESOURCE}`);
export const createProvider = (provider) => api.post(`/${RESOURCE}`, provider);
export const updateProvider = (id, provider) => api.put(`/${RESOURCE}/${id}`, provider);
export const deleteProvider = (id) => api.delete(`/${RESOURCE}/${id}`);
