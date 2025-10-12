// components/SubscriptionGuard.tsx
"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { isSubscriptionValid } from "@/lib/subscriptions/helpers"

export function SubscriptionGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { subscription, loadSubscription, loading } = useSubscriptionStore()

  // Carga inicial: sólo si no hay nada en memoria
  useEffect(() => {
    if (!subscription) {
      loadSubscription()
    }
  }, [subscription, loadSubscription])

  // Redirige si ya tenemos un estado estable y no es válido
  useEffect(() => {
    if (loading) return
    if (!isSubscriptionValid(subscription)) {
      router.replace("/app") // replace evita que quede en el history
    }
  }, [subscription, loading, router])

  if (loading || !isSubscriptionValid(subscription)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <>{children}</>
}
