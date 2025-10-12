"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSubscriptionStore } from "@/lib/suscription-store"
import { isSubscriptionValid } from "@/lib/suscriptions/helpers"

export function SubscriptionGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { subscription, loadSubscription, loading } = useSubscriptionStore()

  useEffect(() => {
    // carga desde cookie __session
    loadSubscription()
  }, [loadSubscription])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  // si no está válida, redirige al dashboard (donde ya tienes el paywall modal)
  if (!isSubscriptionValid(subscription)) {
    router.push("/app")
    return null
  }

  return <>{children}</>
}
