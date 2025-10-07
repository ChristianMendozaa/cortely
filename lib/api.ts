// src/lib/api.ts
"use client";
import axios from "axios";

export const api = axios.create({
  baseURL: "/api/auth",
  withCredentials: true,
});

export async function getMe() {
  try {
    const { data } = await api.get("/users/me"); // ✅ /api/auth/users/me → AUTH/users/me
    return data;
  } catch (e: any) {
    if (e?.response?.status === 401) return null;
    throw e;
  }
}

// -- LOGS de requests --
api.interceptors.request.use((config) => {
  const base = config.baseURL ?? "";
  const url = (config.url ?? "").startsWith("http") ? config.url : base + (config.url ?? "");
  console.log("[auth api] ->", config.method?.toUpperCase(), url, {
    withCredentials: config.withCredentials,
    headers: config.headers,
  });
  return config;
});

// -- LOGS de responses --
api.interceptors.response.use(
  (res) => {
    console.log("[auth api] <-", res.status, res.config.url, res.data);
    return res;
  },
  (err) => {
    const status = err?.response?.status;
    const data = err?.response?.data;
    console.warn("[auth api] x-", status, err?.config?.url, data);
    return Promise.reject(err);
  }
);

// -- Types --
export type MeResponse = {
  uid: string;
  email?: string;
  displayName?: string | null;
  photoURL?: string | null;
  profile?: Record<string, unknown> | null;
};

// ✅ Deja solo lo que usas:
export async function postGoogleLoginOrRegister(payload: { provider_id_token: string; request_uri?: string }) {
  const { data } = await api.post("/google/login_or_register", payload);
  return data;
}

export async function postLogout() {
  const { data } = await api.post("/session/logout");
  return data;
}