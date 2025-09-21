"use client"

import { create } from "zustand"
import { type Subscription, db } from "./simulate-db"

interface SubscriptionState {
  subscription: Subscription | null
  isLoading: boolean
  loadSubscription: (userId: string) => void
  updateSubscription: (userId: string, updates: Partial<Subscription>) => void
  startTrial: (plan: "page" | "page+chatbot" | "custom") => void
  isTrialActive: () => boolean
  getTrialDaysLeft: () => number
  canCreateSite: (userSites: number) => boolean
}

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  subscription: null,
  isLoading: false,

  loadSubscription: (userId: string) => {
    set({ isLoading: true })
    const subscription = db.getSubscriptionByUserId(userId)
    set({ subscription, isLoading: false })
  },

  updateSubscription: (userId: string, updates: Partial<Subscription>) => {
    const updatedSubscription = db.updateSubscription(userId, updates)
    if (updatedSubscription) {
      set({ subscription: updatedSubscription })
    }
  },

  startTrial: (plan: "page" | "page+chatbot" | "custom") => {
    const { subscription } = get()
    if (!subscription) return

    const trialEndsAt = new Date()
    trialEndsAt.setDate(trialEndsAt.getDate() + 7) // 7 days from now

    const updatedSubscription = db.updateSubscription(subscription.userId, {
      plan,
      status: "trial",
      trialEndsAt,
      updatedAt: new Date(),
    })

    if (updatedSubscription) {
      set({ subscription: updatedSubscription })
    }
  },

  isTrialActive: () => {
    const { subscription } = get()
    if (!subscription || subscription.status !== "trial") return false
    if (!subscription.trialEndsAt) return false
    return new Date() < subscription.trialEndsAt
  },

  getTrialDaysLeft: () => {
    const { subscription } = get()
    if (!subscription || subscription.status !== "trial" || !subscription.trialEndsAt) {
      return 0
    }

    const now = new Date()
    const trialEnd = subscription.trialEndsAt
    const diffTime = trialEnd.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    return Math.max(0, diffDays)
  },

  canCreateSite: (userSites: number) => {
    const { subscription } = get()
    if (!subscription) return false

    // Si está en trial, solo puede tener 1 sitio
    if (subscription.status === "trial") {
      return userSites < 1
    }

    // Si está activo, puede crear más sitios (según el plan)
    if (subscription.status === "active") {
      return true // Por ahora sin límite para usuarios activos
    }

    return false
  },
}))
