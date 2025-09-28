// src/lib/auth-store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api, getMe, postEmailLogin, postEmailRegister, postLogout, postSessionLogin, MeResponse } from "./api";
import { loginWithGoogle, auth } from "./firebase";
import { signOut } from "firebase/auth";

type AuthState = {
  user: MeResponse | null;
  isLoading: boolean;
  error?: string;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  fetchMe: () => Promise<void>;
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

      signIn: async (email, password) => {
        set({ isLoading: true, error: undefined });
        try {
          await postEmailLogin({ email, password });
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error al iniciar sesión";
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      signUp: async (name, email, password) => {
        set({ isLoading: true, error: undefined });
        try {
          await postEmailRegister({ email, password, displayName: name });
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error al crear la cuenta";
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      signInWithGoogle: async () => {
        set({ isLoading: true, error: undefined });
        try {
          const idToken = await loginWithGoogle();
          await postSessionLogin({ id_token: idToken });
          await get().fetchMe();
          return { success: true };
        } catch (e: any) {
          const msg = getErr(e) || "Error con Google";
          set({ error: msg });
          return { success: false, error: msg };
        } finally {
          set({ isLoading: false });
        }
      },

      fetchMe: async () => {
        set({ isLoading: true });
        try {
          const me = await getMe();
          set({ user: me ?? null, error: undefined });
        } catch (e: any) {
          const status = e?.response?.status;
          if (status === 401) {
            set({ user: null, error: undefined });
          } else {
            set({ error: getErr(e), user: null });
          }
        } finally {
          set({ isLoading: false });
        }
      },

      signOut: async () => {
        set({ isLoading: true });
        try {
          await postLogout();       // borra cookie httpOnly
          try {
            await signOut(auth);   // limpia sesión local de Firebase
          } catch {}
          set({ user: null, error: undefined });
        } finally {
          set({ isLoading: false });
        }
      },

      clearError: () => set({ error: undefined }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ user: state.user }),
    }
  )
);
