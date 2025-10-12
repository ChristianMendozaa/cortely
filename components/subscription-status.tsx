"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, XCircle, MessageCircle } from "lucide-react"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { useAuthStore } from "@/lib/auth-store"
import { openWhatsAppPayment } from "@/lib/utils/whatsapp"

export function SubscriptionStatus() {
  const { user } = useAuthStore()
  const { subscription } = useSubscriptionStore()

  if (!subscription) return null

  const handleActivateClick = () => {
    if (!user) return
    openWhatsAppPayment(subscription.plan, user.email, user.nickname || "")
  }

  const getStatusInfo = () => {
    switch (subscription.status) {
      case "trial":
        return {
          icon: <Clock className="h-4 w-4" />,
          label: "Prueba gratuita",
          variant: "secondary" as const,
          color: "text-amber-600",
          bgColor: "bg-amber-50 dark:bg-amber-950/20",
        }
      case "active":
        return {
          icon: <CheckCircle className="h-4 w-4" />,
          label: "Activo",
          variant: "default" as const,
          color: "text-green-600",
          bgColor: "bg-green-50 dark:bg-green-950/20",
        }
      case "expired":
        return {
          icon: <XCircle className="h-4 w-4" />,
          label: "Expirado",
          variant: "destructive" as const,
          color: "text-red-600",
          bgColor: "bg-red-50 dark:bg-red-950/20",
        }
      default:
        return {
          icon: <XCircle className="h-4 w-4" />,
          label: "Inactivo",
          variant: "outline" as const,
          color: "text-gray-600",
          bgColor: "bg-gray-50 dark:bg-gray-950/20",
        }
    }
  }

  const statusInfo = getStatusInfo()
  const planNames = {
    page: "Página",
    "page+chatbot": "Página + Chatbot",
    custom: "A Medida",
  }

  return (
    <Card className={statusInfo.bgColor}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <span className={statusInfo.color}>{statusInfo.icon}</span>
          Estado de suscripción
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Plan {planNames[subscription.plan]}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
              {subscription.status === "trial" && subscription.trialEndsAt && (
                <span className="text-sm text-muted-foreground">
                  hasta {new Date(subscription.trialEndsAt).toLocaleDateString("es-ES")}
                </span>
              )}
            </div>
          </div>
        </div>

        {subscription.status === "trial" && (
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground mb-3">Activa tu suscripción para continuar después del trial</p>
            <Button onClick={handleActivateClick} className="w-full bg-green-600 hover:bg-green-700 text-white">
              <MessageCircle className="mr-2 h-4 w-4" />
              Activar por WhatsApp
            </Button>
          </div>
        )}

        {subscription.status === "expired" && (
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground mb-3">Tu suscripción ha expirado. Reactívala para continuar.</p>
            <Button onClick={handleActivateClick} className="w-full bg-green-600 hover:bg-green-700 text-white">
              <MessageCircle className="mr-2 h-4 w-4" />
              Reactivar por WhatsApp
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
