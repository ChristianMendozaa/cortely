import type { Site } from "@/lib/simulate-db"

export function updateSiteStatusBasedOnSubscription(
  site: Site,
  subscriptionStatus: "trial" | "active" | "expired",
  trialEndsAt?: string,
): Site["status"] {
  // Si el sitio está en draft, mantenerlo así
  if (site.status === "draft") {
    return "draft"
  }

  // Si la suscripción está activa, el sitio puede estar publicado
  if (subscriptionStatus === "active") {
    return site.status === "paused" ? "published" : site.status
  }

  // Si está en trial y no ha expirado, mantener publicado
  if (subscriptionStatus === "trial" && trialEndsAt) {
    const now = new Date()
    const trialEnd = new Date(trialEndsAt)
    if (now < trialEnd) {
      return site.status
    }
  }

  // Si el trial expiró o la suscripción expiró, pausar sitios publicados
  if (site.status === "published") {
    return "paused"
  }

  return site.status
}

export function getSiteStatusInfo(status: Site["status"]) {
  switch (status) {
    case "draft":
      return {
        label: "Borrador",
        color: "text-gray-600",
        bgColor: "bg-gray-100 dark:bg-gray-800",
        description: "Los cambios son borrador hasta que publiques",
      }
    case "published":
      return {
        label: "Publicado",
        color: "text-green-600",
        bgColor: "bg-green-100 dark:bg-green-800",
        description: "Tu sitio está online",
      }
    case "paused":
      return {
        label: "En pausa",
        color: "text-amber-600",
        bgColor: "bg-amber-100 dark:bg-amber-800",
        description: "Sitio pausado por trial expirado",
      }
    default:
      return {
        label: "Desconocido",
        color: "text-gray-600",
        bgColor: "bg-gray-100 dark:bg-gray-800",
        description: "",
      }
  }
}
