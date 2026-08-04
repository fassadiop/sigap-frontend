import axios from "axios";
import { APP_CONFIG } from "@/config/app";

export const api = axios.create({
  baseURL: APP_CONFIG.apiUrl,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("access_token")
      : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // IMPORTANT :
  // Si la requête envoie un FormData, on laisse
  // le navigateur définir automatiquement
  // multipart/form-data avec son boundary.
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);