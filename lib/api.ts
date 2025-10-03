// src/lib/api.ts
"use client";
import axios from "axios";

//
// 👇 Cliente SOLO para el backend de AUTH (proxied por Next)
//     /api/auth/*  ->  AUTH_SERVICE/:path*
//
export const api = axios.create({
  baseURL: "/api/auth",
  withCredentials: true, // importante para la cookie httpOnly
});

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

// -- Helpers (rutas relativas al baseURL /api/auth) --
export async function getMe(): Promise<MeResponse | null> {
  try {
    const { data } = await api.get<MeResponse>("/users/me");
    return data;
  } catch (e: any) {
    if (e?.response?.status === 401) {
      console.log("[getMe] 401 => null");
      return null;
    }
    throw e;
  }
}

export async function postEmailLogin(payload: { email: string; password: string }) {
  const { data } = await api.post("/auth/email/login", payload);
  return data;
}

export async function postEmailRegister(payload: { email: string; password: string; displayName?: string }) {
  const { data } = await api.post("/auth/email/register", payload);
  return data;
}

export async function postSessionLogin(payload: { id_token: string }) {
  const { data } = await api.post("/auth/session/login", payload);
  return data;
}

export async function postLogout() {
  const { data } = await api.post("/auth/session/logout");
  return data;
}
