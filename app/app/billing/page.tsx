"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CreditCard, MessageCircle, CheckCircle, AlertCircle, Clock, Zap } from "lucide-react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { SubscriptionStatus } from "@/components/subscription-status"
import { PaymentButtons } from "@/components/payment-buttons"

export default function BillingPage() {
  return (
    <AuthGuard>
      <BillingContent />
    </AuthGuard>
  )
}

function BillingContent() {
  const { user } = useAuthStore()
  const { subscription, loadSubscription } = useSubscriptionStore()

  const [paymentStatus, setPaymentStatus] = useState<"pending" | "verified" | "expired">("pending")

  useEffect(() => {
    if (user) {
      loadSubscription(user.id)
    }
  }, [user, loadSubscription])

  useEffect(() => {
    if (subscription) {
      setPaymentStatus(subscription.status === "active" ? "verified" : "pending")
    }
  }, [subscription])

  const handleWhatsAppPayment = (plan: string, price: string) => {
    const message = `¡Hola! Quiero activar el plan *${plan}* (${price}/mes).

📧 Email: ${user?.email}
💳 Plan: ${plan}
💰 Precio: ${price}/mes

¿Podrían enviarme los datos para realizar el pago?

¡Gracias!`

    const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link
            href="/app"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al dashboard
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Facturación y Suscripción</h1>
          <p className="text-muted-foreground">Gestiona tu plan y métodos de pago</p>
        </div>

        {/* Current Plan */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Plan Actual
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold">
                  {subscription?.plan === "page"
                    ? "Página"
                    : subscription?.plan === "page+chatbot"
                      ? "Página + Chatbot"
                      : "Plan Personalizado"}
                </h3>
                <p className="text-muted-foreground">
                  {subscription?.status === "trial"
                    ? `Prueba gratuita - ${subscription?.trialEndsAt?.toLocaleDateString("es-ES", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}`
                    : subscription?.status === "active"
                      ? "Plan activo"
                      : "Plan expirado"}
                </p>
              </div>

              <Badge
                variant={
                  subscription?.status === "active"
                    ? "default"
                    : subscription?.status === "trial"
                      ? "secondary"
                      : "destructive"
                }
              >
                {subscription?.status === "trial"
                  ? "Prueba Gratuita"
                  : subscription?.status === "active"
                    ? "Activo"
                    : "Expirado"}
              </Badge>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Precio:</span>
                <p className="font-medium">
                  {subscription?.plan === "page"
                    ? "$29/mes"
                    : subscription?.plan === "page+chatbot"
                      ? "$49/mes"
                      : "Consultar"}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Próximo pago:</span>
                <p className="font-medium">
                  {subscription?.status === "trial" ? "Después del trial" : "No programado"}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Método de pago:</span>
                <p className="font-medium">WhatsApp</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Status */}
        <SubscriptionStatus />

        {/* Payment Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              Estado de Verificación de Pago
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
              {paymentStatus === "verified" ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-600">Pago verificado</span>
                </>
              ) : paymentStatus === "pending" ? (
                <>
                  <Clock className="w-5 h-5 text-yellow-600" />
                  <span className="font-medium text-yellow-600">Verificación pendiente</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-red-600">Pago expirado</span>
                </>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              {paymentStatus === "verified"
                ? "Tu pago ha sido verificado y tu plan está activo."
                : paymentStatus === "pending"
                  ? "Estamos verificando tu pago. Esto puede tomar hasta 24 horas."
                  : "Tu pago ha expirado. Contacta soporte para reactivar tu plan."}
            </p>

            {paymentStatus !== "verified" && (
              <Button
                onClick={() => {
                  const message = `¡Hola! Necesito ayuda con la verificación de mi pago.

📧 Email: ${user?.email}
💳 Plan: ${subscription?.plan}
📅 Estado: ${paymentStatus === "pending" ? "Verificación pendiente" : "Pago expirado"}

¿Podrían ayudarme?`

                  const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, "_blank")
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Contactar Soporte
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Available Plans */}
        <Card>
          <CardHeader>
            <CardTitle>Planes Disponibles</CardTitle>
            <CardDescription>Cambia o actualiza tu plan en cualquier momento</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Plan Página */}
              <div className="border rounded-lg p-4">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold">Página</h3>
                  <p className="text-2xl font-bold">
                    $29<span className="text-sm font-normal">/mes</span>
                  </p>
                </div>
                <ul className="space-y-2 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />1 página web profesional
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Editor visual
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    WhatsApp integrado
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Analytics básicos
                  </li>
                </ul>
                {/* Payment Buttons */}
                <PaymentButtons plan="page" />
              </div>

              {/* Plan Página + Chatbot */}
              <div className="border rounded-lg p-4 border-primary bg-primary/5">
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold">Página + Chatbot</h3>
                    <Badge>Popular</Badge>
                  </div>
                  <p className="text-2xl font-bold">
                    $49<span className="text-sm font-normal">/mes</span>
                  </p>
                </div>
                <ul className="space-y-2 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Todo del plan Página
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Chatbot inteligente 24/7
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Captura de leads
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Analytics avanzados
                  </li>
                </ul>
                {/* Payment Buttons */}
                <PaymentButtons plan="page+chatbot" />
              </div>

              {/* Plan A Medida */}
              <div className="border rounded-lg p-4">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold">A Medida</h3>
                  <p className="text-2xl font-bold">Consultar</p>
                </div>
                <ul className="space-y-2 text-sm mb-4">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Diseño personalizado
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Funcionalidades especiales
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Integraciones
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Soporte dedicado
                  </li>
                </ul>
                {/* Payment Buttons */}
                <PaymentButtons plan="custom" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>¿Cómo funciona el pago?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-2">1. Contacta por WhatsApp</h4>
                <p className="text-sm text-muted-foreground">
                  Haz clic en "Seleccionar" del plan que quieres y te enviaremos los datos de pago.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-2">2. Realiza el pago</h4>
                <p className="text-sm text-muted-foreground">
                  Puedes pagar por transferencia, tarjeta o efectivo según tu preferencia.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-2">3. Activación inmediata</h4>
                <p className="text-sm text-muted-foreground">
                  Una vez verificado el pago, tu plan se activa automáticamente.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
