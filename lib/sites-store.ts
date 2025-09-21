"use client"

import { create } from "zustand"
import { type Site, db } from "./simulate-db"

interface SitesState {
  sites: Site[]
  currentSite: Site | null
  isLoading: boolean
  loadUserSites: (userId: string) => void
  createSite: (siteData: Omit<Site, "id" | "createdAt" | "updatedAt">) => Promise<Site>
  updateSite: (id: string, updates: Partial<Site>) => Promise<Site | null>
  deleteSite: (id: string) => Promise<boolean>
  setCurrentSite: (site: Site | null) => void
  getSiteByNickname: (nickname: string) => Site | null
}

export const useSitesStore = create<SitesState>((set, get) => ({
  sites: [],
  currentSite: null,
  isLoading: false,

  loadUserSites: (userId: string) => {
    set({ isLoading: true })
    const sites = db.getSitesByOwner(userId)
    set({ sites, isLoading: false })
  },

  createSite: async (siteData) => {
    set({ isLoading: true })

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newSite = db.createSite(siteData)
    const { sites } = get()

    set({
      sites: [...sites, newSite],
      currentSite: newSite,
      isLoading: false,
    })

    return newSite
  },

  updateSite: async (id: string, updates: Partial<Site>) => {
    set({ isLoading: true })

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 300))

    const updatedSite = db.updateSite(id, updates)

    if (updatedSite) {
      const { sites, currentSite } = get()
      const updatedSites = sites.map((site) => (site.id === id ? updatedSite : site))

      set({
        sites: updatedSites,
        currentSite: currentSite?.id === id ? updatedSite : currentSite,
        isLoading: false,
      })
    } else {
      set({ isLoading: false })
    }

    return updatedSite
  },

  deleteSite: async (id: string) => {
    set({ isLoading: true })

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500))

    const success = db.deleteSite(id)

    if (success) {
      const { sites, currentSite } = get()
      const updatedSites = sites.filter((site) => site.id !== id)

      set({
        sites: updatedSites,
        currentSite: currentSite?.id === id ? null : currentSite,
        isLoading: false,
      })
    } else {
      set({ isLoading: false })
    }

    return success
  },

  setCurrentSite: (site: Site | null) => {
    set({ currentSite: site })
  },

  getSiteByNickname: (nickname: string) => {
    return db.getSiteByNickname(nickname)
  },
}))
