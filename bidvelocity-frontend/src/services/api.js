import axios from "axios";

export const apiBaseUrl = (
  window.__APP_CONFIG__?.apiBaseUrl ||
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:8080"
).replace(/\/+$/, "");

export const webSocketUrl =
  window.__APP_CONFIG__?.webSocketUrl ||
  import.meta.env.VITE_WEBSOCKET_URL ||
  `${apiBaseUrl.replace(/^http/, "ws")}/ws`;

const api = axios.create({
  baseURL: apiBaseUrl
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;