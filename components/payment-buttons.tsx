"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Zap } from "lucide-react"
import { useAuthStore } from "@/lib/auth-store"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { openWhatsAppPayment, openWhatsAppCustom } from "@/lib/utils/whatsapp"

interface PaymentButtonsProps {
  plan: "page" | "page+chatbot" | "custom"
  showTrialOption?: boolean
  onTrialStart?: () => void
}

export function PaymentButtons({ plan, showTrialOption = false, onTrialStart }: PaymentButtonsProps) {
  const { user } = useAuthStore()
  const { startTrial } = useSubscriptionStore()

  const handleWhatsAppPayment = () => {
    if (!user) return

    if (plan === "custom") {
      openWhatsAppCustom(user.email, user.nickname || "")
    } else {
      openWhatsAppPayment(plan, user.email, user.nickname || "")
    }
  }

  const handleTrialStart = () => {
    if (!user) return
    startTrial(plan)
    onTrialStart?.()
  }

  const planNames = {
    page: "Plan Página",
    "page+chatbot": "Plan Página + Chatbot",
    custom: "Plan A Medida",
  }

  const planPrices = {
    page: "$29/mes",
    "page+chatbot": "$49/mes",
    custom: "Precio personalizado",
  }

  return (
    <div className="space-y-3">
      {showTrialOption && plan !== "custom" && (
        <Button onClick={handleTrialStart} className="w-full bg-blue-600 hover:bg-blue-700 text-white" size="lg">
          <Zap className="mr-2 h-4 w-4" />
          Comenzar prueba gratuita (7 días)
        </Button>
      )}

      <Button
        onClick={handleWhatsAppPayment}
        variant={showTrialOption && plan !== "custom" ? "outline" : "default"}
        className={`w-full ${!showTrialOption || plan === "custom" ? "bg-green-600 hover:bg-green-700 text-white" : "border-green-600 text-green-600 hover:bg-green-50"}`}
        size="lg"
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        {plan === "custom" ? "Contactar por WhatsApp" : `Pagar ${planPrices[plan]} por WhatsApp`}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        {plan === "custom"
          ? "Te contactaremos para crear una solución personalizada"
          : "Te enviaremos los datos de pago por WhatsApp"}
      </p>
    </div>
  )
}
