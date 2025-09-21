"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { User } from "./simulate-db"
import { db } from "./simulate-db"

interface AuthState {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signOut: () => void
  updateUser: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,

      signIn: async (email: string, password: string) => {
        set({ isLoading: true })

        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = db.getUserByEmail(email)

        if (!user) {
          set({ isLoading: false })
          return { success: false, error: "Usuario no encontrado" }
        }

        // En una app real, verificaríamos la contraseña
        set({ user, isLoading: false })
        return { success: true }
      },

      signUp: async (name: string, email: string, password: string) => {
        set({ isLoading: true })

        // Simular delay de red
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const existingUser = db.getUserByEmail(email)

        if (existingUser) {
          set({ isLoading: false })
          return { success: false, error: "El email ya está registrado" }
        }

        const user = db.createUser({
          name,
          email,
          avatar: `/placeholder.svg?height=40&width=40&query=avatar-${name}`,
        })

        // Crear suscripción de trial automáticamente
        db.createSubscription({
          userId: user.id,
          plan: "page",
          status: "trial",
          trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
        })

        set({ user, isLoading: false })
        return { success: true }
      },

      signOut: () => {
        set({ user: null })
      },

      updateUser: (updates: Partial<User>) => {
        const { user } = get()
        if (!user) return

        const updatedUser = db.updateUser(user.id, updates)
        if (updatedUser) {
          set({ user: updatedUser })
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ user: state.user }),
    },
  ),
)
