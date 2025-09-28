// src/lib/api.ts
"use client";
import axios from "axios";

export const api = axios.create({
  baseURL: "/api",       // usa rewrites en next.config.js
  withCredentials: true, // importante para cookie de sesión httpOnly
});

// Helpers
export type MeResponse = {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  profile?: Record<string, unknown> | null;
};

export async function getMe(): Promise<MeResponse | null> {
  try {
    const { data } = await api.get<MeResponse>("/users/me");
    return data;
  } catch (e: any) {
    if (e?.response?.status === 401) return null;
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

// backend crea la cookie httpOnly aquí
export async function postSessionLogin(payload: { id_token: string }) {
  const { data } = await api.post("/auth/session/login", payload);
  return data;
}

export async function postLogout() {
  const { data } = await api.post("/auth/session/logout");
  return data;
}
