// src/lib/auth-store.ts
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getMe,
  postLogout,
  postGoogleLoginOrRegister,
  MeResponse,
} from "./api";
import { auth, loginWithGoogleIdpToken } from "./firebase";
import { signOut as firebaseSignOut } from "firebase/auth";

type AuthState = {
  user: MeResponse | null;
  isLoading: boolean;
  error?: string;
  bootstrapped: boolean; // <- clave para saber si ya intentamos cargar sesión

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

      clearError: () => set({ error: undefined }),

      // ✅ Solo Google
      signInWithGoogle: async () => {
        set({ isLoading: true, error: undefined });
        try {
          const googleIdpToken = await loginWithGoogleIdpToken(); // <-- token de Google (IdP)
          await postGoogleLoginOrRegister({
            provider_id_token: googleIdpToken,
            request_uri: window.location.origin, // recomendable
          });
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
          set({ user: me ?? null, error: undefined, bootstrapped: true });
        } catch (e: any) {
          const status = e?.response?.status;
          if (status === 401) set({ user: null, error: undefined, bootstrapped: true });
          else set({ user: null, error: getErr(e), bootstrapped: true });
        } finally {
          set({ isLoading: false });
        }
      },

      signOut: async () => {
        set({ isLoading: true });
        try {
          await postLogout();
          try { await firebaseSignOut(auth); } catch { }
          set({ user: null, error: undefined });
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    { name: "auth-storage", partialize: (s) => ({ user: s.user }) }
  )
);
