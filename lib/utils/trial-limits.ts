import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { useSitesStore } from "@/lib/sites-store"
import { useAuthStore } from "@/lib/auth-store"

export function useTrialLimits() {
  const { user } = useAuthStore()
  const { subscription } = useSubscriptionStore()
  const { sites } = useSitesStore()

  const isInTrial = subscription?.status === "trial"
  const userSites = sites.filter((site) => site.ownerId === user?.id)
  const publishedSites = userSites.filter((site) => site.status === "published")

  const canCreateSite = () => {
    if (!isInTrial) return true
    return userSites.length === 0 // Solo 1 sitio en trial
  }

  const canPublishSite = () => {
    if (!isInTrial) return true
    return publishedSites.length === 0 // Solo 1 sitio publicado en trial
  }

  const getTrialLimitMessage = (action: "create" | "publish") => {
    if (action === "create") {
      return "En la prueba gratuita solo puedes crear 1 sitio. Activa tu plan para crear sitios ilimitados."
    }
    return "En la prueba gratuita solo puedes publicar 1 sitio. Activa tu plan para publicar sitios ilimitados."
  }

  const getRemainingTrialDays = () => {
    if (!subscription?.trialEndsAt) return 0
    const now = new Date()
    const trialEnd = new Date(subscription.trialEndsAt)
    const diff = trialEnd.getTime() - now.getTime()
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
  }

  return {
    isInTrial,
    canCreateSite: canCreateSite(),
    canPublishSite: canPublishSite(),
    getTrialLimitMessage,
    getRemainingTrialDays,
    userSitesCount: userSites.length,
    publishedSitesCount: publishedSites.length,
  }
}
