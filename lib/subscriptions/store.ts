"use client"

import { create } from "zustand"
import { fetchMySubscription } from "@/lib/subscriptions/api"
import type { SubscriptionInfo } from "@/lib/subscriptions/helpers"

type State = {
  subscription: SubscriptionInfo | null
  loading: boolean
  error: string | null

  // control interno
  _lastFetchAt: number | null
  _hasLoadedOnce: boolean

  loadSubscription: (opts?: { force?: boolean }) => Promise<void>
}

export const useSubscriptionStore = create<State>((set, get) => ({
  subscription: null,
  loading: false,
  error: null,
  _lastFetchAt: null,
  _hasLoadedOnce: false,

  async loadSubscription(opts?: { force?: boolean }) {
    const { force } = opts ?? {}
    const state = get()

    // evita flood si ya pedimos hace muy poco (3s)
    const now = Date.now()
    if (!force && state._lastFetchAt && now - state._lastFetchAt < 3000) {
      console.debug("[subscriptions/store] skip: called too soon")
      return
    }

    // si ya cargamos y tenemos subscription válida en memoria, evita refetch a menos que force
    if (!force && state._hasLoadedOnce && state.subscription) {
      console.debug("[subscriptions/store] skip: already have subscription in memory")
      return
    }

    console.debug("[subscriptions/store] loadSubscription() called")
    set({ loading: true, error: null, _lastFetchAt: now })
    try {
      const data = await fetchMySubscription()
      console.debug("[subscriptions/store] SUCCESS ->", data)
      set({
        subscription: data.subscription,
        loading: false,
        _hasLoadedOnce: true,
        _lastFetchAt: Date.now(),
      })
    } catch (e: any) {
      console.warn("[subscriptions/store] ERROR ->", e)
      set({
        subscription: null,
        loading: false,
        error: e?.message || "No se pudo cargar la suscripción",
        _hasLoadedOnce: true,
        _lastFetchAt: Date.now(),
      })
    }
  },
}))
