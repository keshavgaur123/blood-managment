import axios from "axios";

const API = axios.create({baseURL: import.meta.env.VITE_BASEURL});

API.interceptors.request.use((req) => {
  if (localStorage.getItem("token")) {
    req.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  }
  return req;
});

// Auth APIs
export const authAPI = {
  login: (email, password, role) => API.post('/auth/login', { email, password, role }),
  register: (data) => API.post('/auth/register', data),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/user'),
};

// Donor APIs
export const donorAPI = {
  getAll: () => API.get('/donors'),
  create: (data) => API.post('/donors', data),
  get: (id) => API.get(`/donors/${id}`),
  update: (id, data) => API.put(`/donors/${id}`, data),
  delete: (id) => API.delete(`/donors/${id}`),
};

// Hospital APIs
export const hospitalAPI = {
  getAll: () => API.get('/hospitals'),
  create: (data) => API.post('/hospitals', data),
  get: (id) => API.get(`/hospitals/${id}`),
  update: (id, data) => API.put(`/hospitals/${id}`, data),
  delete: (id) => API.delete(`/hospitals/${id}`),
};

// Donation APIs
export const donationAPI = {
  getAll: () => API.get('/donations'),
  create: (data) => API.post('/donations', data),
  get: (id) => API.get(`/donations/${id}`),
  update: (id, data) => API.put(`/donations/${id}`, data),
  delete: (id) => API.delete(`/donations/${id}`),
};

// Blood Inventory APIs
export const inventoryAPI = {
  getAll: () => API.get('/blood-inventory'),
  create: (data) => API.post('/blood-inventory', data),
  get: (id) => API.get(`/blood-inventory/${id}`),
  update: (id, data) => API.put(`/blood-inventory/${id}`, data),
  delete: (id) => API.delete(`/blood-inventory/${id}`),
};

// Blood Request APIs
export const bloodRequestAPI = {
  getAll: () => API.get('/blood-requests'),
  create: (data) => API.post('/blood-requests', data),
  get: (id) => API.get(`/blood-requests/${id}`),
  update: (id, data) => API.put(`/blood-requests/${id}`, data),
  delete: (id) => API.delete(`/blood-requests/${id}`),
  approve: (id) => API.post(`/blood-requests/${id}/approve`),
  reject: (id, reason) => API.post(`/blood-requests/${id}/reject`, { reason }),
};

export default API;

