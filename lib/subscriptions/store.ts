// lib/subscriptions/store.ts
"use client"

import { create } from "zustand"
import { fetchMySubscription } from "@/lib/subscriptions/api"
import type { SubscriptionInfo } from "@/lib/subscriptions/helpers"

type LoadOpts = { force?: boolean; uid?: string }

type State = {
  subscription: SubscriptionInfo | null
  loading: boolean
  error: string | null

  _lastFetchAt: number | null
  _hasLoadedOnce: boolean
  currentUid: string | null      // 👈 quién es el dueño del cache
  requestId: number              // 👈 para anti-race

  setUser: (uid: string | null) => void
  reset: () => void
  loadSubscription: (opts?: LoadOpts) => Promise<void>
}

export const useSubscriptionStore = create<State>((set, get) => ({
  subscription: null,
  loading: false,
  error: null,

  _lastFetchAt: null,
  _hasLoadedOnce: false,
  currentUid: null,
  requestId: 0,

  setUser(uid) {
    const s = get()
    if (s.currentUid !== uid) {
      // invalida cache al cambiar de usuario
      set({
        currentUid: uid,
        subscription: null,
        error: null,
        _hasLoadedOnce: false,
        _lastFetchAt: null,
      })
    }
  },

  reset() {
    set({
      subscription: null,
      loading: false,
      error: null,
      _lastFetchAt: null,
      _hasLoadedOnce: false,
      currentUid: null,
      requestId: 0,
    })
  },

  async loadSubscription(opts?: LoadOpts) {
    const { force, uid } = opts ?? {}
    const state = get()

    // Si me pasan uid, sincroniza el owner
    if (typeof uid !== "undefined" && uid !== state.currentUid) {
      // Si cambió el uid, invalida cache
      set({
        currentUid: uid,
        subscription: null,
        error: null,
        _hasLoadedOnce: false,
        _lastFetchAt: null,
      })
    }

    const now = Date.now()
    const owner = get().currentUid

    // Throttle 3s si no es force y ya hay fetch reciente para ESTE owner
    if (!force && state._lastFetchAt && now - state._lastFetchAt < 3000) {
      console.debug("[subscriptions/store] skip: called too soon")
      return
    }

    // Si ya cargamos algo para ESTE owner y lo tenemos en memoria, evita refetch (a menos que force)
    if (!force && state._hasLoadedOnce && state.subscription && owner) {
      console.debug("[subscriptions/store] skip: already in memory for owner", owner)
      return
    }

    // Anti-race: marca requestId
    const reqId = state.requestId + 1
    set({ loading: true, error: null, _lastFetchAt: now, requestId: reqId })

    try {
      const data = await fetchMySubscription()

      // Si durante el fetch cambió el usuario o ya hay una request más nueva, descarta
      const still = get()
      if (still.requestId !== reqId || still.currentUid !== owner) {
        console.debug("[subscriptions/store] drop stale response (race)")
        return
      }

      set({
        subscription: data.subscription,
        loading: false,
        _hasLoadedOnce: true,
        _lastFetchAt: Date.now(),
      })
    } catch (e: any) {
      // Igual chequea carrera
      const still = get()
      if (still.requestId !== reqId || still.currentUid !== owner) {
        console.debug("[subscriptions/store] drop stale error (race)")
        return
      }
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
