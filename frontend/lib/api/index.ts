import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem("auth");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as { accessToken?: string };
        if (parsed.accessToken) {
          config.headers = config.headers ?? {};
          config.headers.Authorization = `Bearer ${parsed.accessToken}`;
        }
      } catch {
        localStorage.removeItem("auth");
      }
    }
  }
  return config;
});
