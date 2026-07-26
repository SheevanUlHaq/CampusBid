import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Attach JWT to every outgoing request if it exists in localStorage.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("campusbid_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-logout on 401 — token expired or invalid.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("campusbid_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
