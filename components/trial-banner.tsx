"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, Zap } from "lucide-react"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { useAuthStore } from "@/lib/auth-store"
import { openWhatsAppPayment } from "@/lib/utils/whatsapp"

export function TrialBanner() {
  const { user } = useAuthStore()
  const { subscription } = useSubscriptionStore()
  const [timeLeft, setTimeLeft] = useState<string>("")

  useEffect(() => {
    if (!subscription || subscription.status !== "trial") return

    const updateTimeLeft = () => {
      const now = new Date()
      const trialEnd = new Date(subscription.trialEndsAt!)
      const diff = trialEnd.getTime() - now.getTime()

      if (diff <= 0) {
        setTimeLeft("Expirado")
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

      if (days > 0) {
        setTimeLeft(`${days} día${days > 1 ? "s" : ""} y ${hours} hora${hours > 1 ? "s" : ""}`)
      } else if (hours > 0) {
        setTimeLeft(`${hours} hora${hours > 1 ? "s" : ""} y ${minutes} minuto${minutes > 1 ? "s" : ""}`)
      } else {
        setTimeLeft(`${minutes} minuto${minutes > 1 ? "s" : ""}`)
      }
    }

    updateTimeLeft()
    const interval = setInterval(updateTimeLeft, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [subscription])

  if (!subscription || subscription.status !== "trial") {
    return null
  }

  const handleActivateClick = () => {
    if (!user) return
    openWhatsAppPayment(subscription.plan, user.email, user.nickname || "")
  }

  return (
    <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 flex-shrink-0">
              <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-amber-900 dark:text-amber-100">Prueba gratuita activa</p>
              <p className="text-sm text-amber-700 dark:text-amber-300 truncate">Te quedan {timeLeft} de prueba</p>
            </div>
          </div>
          <Button
            onClick={handleActivateClick}
            className="bg-amber-600 hover:bg-amber-700 text-white w-full sm:w-auto flex-shrink-0"
            size="sm"
          >
            <Zap className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">Activar por WhatsApp</span>
            <span className="sm:hidden">Activar</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
