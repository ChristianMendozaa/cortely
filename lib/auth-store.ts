// src/lib/auth-store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getMe,
  postEmailLogin,
  postEmailRegister,
  postLogout,
  postSessionLogin,
  MeResponse,
} from "./api";
import { loginWithGoogle, auth } from "./firebase";
import { signOut as firebaseSignOut } from "firebase/auth";

type AuthState = {
  user: MeResponse | null;
  isLoading: boolean;
  error?: string;
  bootstrapped: boolean; // <- clave para saber si ya intentamos cargar sesión

  // acciones:
  signIn: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  signUp: (
    name: string,
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  fetchMe: () => Promise<void>;

  // util:
  clearError: () => void;
};

const getErr = (e: any) =>
  e?.response?.data?.detail?.error?.message ??
  e?.response?.data?.detail?.message ??
  e?.response?.data?.error?.message ??
  e?.response?.data?.message ??
  e?.message ??
  "Unexpected error";

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      error: undefined,
      bootstrapped: false,

      clearError: () => {
        console.log("[auth] clearError");
        set({ error: undefined });
      },

      // Iniciar sesión con email y contraseña
      signIn: async (email, password) => {
        console.log("[auth] signIn start:", { email });
        set({ isLoading: true, error: undefined });
        try {
          await postEmailLogin({ email, password });
          console.log("[auth] signIn -> postEmailLogin OK");
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error al iniciar sesión";
          console.error("[auth] signIn error:", msg, e);
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      // Registro de usuario
      signUp: async (name, email, password) => {
        console.log("[auth] signUp start:", { name, email });
        set({ isLoading: true, error: undefined });
        try {
          await postEmailRegister({ email, password, displayName: name });
          console.log("[auth] signUp -> postEmailRegister OK");
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error al crear la cuenta";
          console.error("[auth] signUp error:", msg, e);
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      // Iniciar sesión con Google
      signInWithGoogle: async () => {
        console.log("[auth] signInWithGoogle start");
        set({ isLoading: true, error: undefined });
        try {
          const idToken = await loginWithGoogle();
          console.log("[auth] Google idToken:", idToken?.slice?.(0, 12), "...");
          await postSessionLogin({ id_token: idToken });
          console.log("[auth] session/login OK");
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error con Google";
          console.error("[auth] signInWithGoogle error:", msg, e);
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      // Cargar sesión desde la API (/users/me)
      fetchMe: async () => {
        console.log("[auth] fetchMe start");
        set({ isLoading: true });
        try {
          const me = await getMe(); // devuelve null si 401
          console.log("[auth] fetchMe response:", me);
          set({
            user: me ?? null,
            error: undefined,
            bootstrapped: true,
          });
          console.log("[auth] fetchMe done => bootstrapped = true");
        } catch (e: any) {
          const status = e?.response?.status;
          if (status === 401) {
            console.warn("[auth] fetchMe => 401 -> no user");
            set({ user: null, error: undefined, bootstrapped: true });
          } else {
            const msg = getErr(e);
            console.error("[auth] fetchMe error:", msg, e);
            set({ user: null, error: msg, bootstrapped: true });
          }
        } finally {
          set({ isLoading: false });
        }
      },

      // Cerrar sesión
      signOut: async () => {
        console.log("[auth] signOut start");
        set({ isLoading: true });
        try {
          await postLogout(); // borra cookie httpOnly en tu backend
          console.log("[auth] signOut -> postLogout OK");
          // limpia también la sesión local de Firebase (si existiera)
          try {
            await firebaseSignOut(auth);
            console.log("[auth] Firebase signOut done");
          } catch (err) {
            console.warn("[auth] Firebase signOut error o no aplica:", err);
          }
          set({ user: null, error: undefined });
        } catch (e: any) {
          console.error("[auth] signOut error:", e);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "auth-storage",
      // Persistimos sólo el usuario. Ojo: bootstrapped NO se persiste,
      // ya que debe recalcularse en cada reload con fetchMe().
      partialize: (state) => ({ user: state.user }),
    }
  )
);
