"use client"

import { create } from "zustand"
import { fetchMySubscription } from "@/lib/suscriptions/api"
import type { SubscriptionInfo } from "@/lib/suscriptions/helpers"

type State = {
  subscription: SubscriptionInfo | null
  loading: boolean
  error: string | null
  loadSubscription: () => Promise<void>
}

export const useSubscriptionStore = create<State>((set, get) => ({
  subscription: null,
  loading: false,
  error: null,

  async loadSubscription() {
    const prev = get().subscription
    console.log("[subscription-store] loadSubscription() start. prev =", prev)
    set({ loading: true, error: null })
    try {
      const data = await fetchMySubscription()
      console.log("[subscription-store] success:", data)
      set({ subscription: data.subscription, loading: false })
      return // ← explícito (opcional)
    } catch (e: any) {
      console.warn("[subscription-store] error:", e)
      set({
        subscription: null,
        loading: false,
        error: e?.message || "No se pudo cargar la suscripción",
      })
      return // ← explícito (opcional)
    }
  },
}))
