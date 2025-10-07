"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowLeft, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Prueba gratis por 7 días
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Elige el plan perfecto para tu negocio</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Todos los planes incluyen prueba gratuita. Sin permanencia, cancela cuando quieras.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {/* Plan Página */}
          <Card className="relative">
            <CardHeader>
              <CardTitle className="text-2xl">Página</CardTitle>
              <CardDescription>Ideal para emprendedores y pequeños negocios</CardDescription>
              <div className="mt-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-muted-foreground">/mes</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">1 página web profesional</span>
                    <p className="text-sm text-muted-foreground">Diseño responsive y optimizado</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Editor visual intuitivo</span>
                    <p className="text-sm text-muted-foreground">Edita textos e imágenes con un clic</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">WhatsApp integrado</span>
                    <p className="text-sm text-muted-foreground">Botones de contacto directo</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">URL personalizada</span>
                    <p className="text-sm text-muted-foreground">tudominio.com/tu-negocio</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Analytics básicos</span>
                    <p className="text-sm text-muted-foreground">Visitas y clics a WhatsApp</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Soporte por email</span>
                    <p className="text-sm text-muted-foreground">Respuesta en 24 horas</p>
                  </div>
                </li>
              </ul>
              <Link href="/auth/sign-up" className="w-full">
                <Button className="w-full" size="lg">
                  Probar Gratis 7 Días
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Plan Página + Chatbot */}
          <Card className="relative border-primary shadow-lg scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary text-primary-foreground px-4 py-1">Más Popular</Badge>
            </div>
            <CardHeader>
              <CardTitle className="text-2xl">Página + Chatbot</CardTitle>
              <CardDescription>Para negocios que quieren automatizar y crecer</CardDescription>
              <div className="mt-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-muted-foreground">/mes</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Todo del plan Página</span>
                    <p className="text-sm text-muted-foreground">Todas las características anteriores</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Chatbot inteligente 24/7</span>
                    <p className="text-sm text-muted-foreground">Responde automáticamente a tus clientes</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Respuestas automáticas</span>
                    <p className="text-sm text-muted-foreground">Configura respuestas personalizadas</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Captura de leads</span>
                    <p className="text-sm text-muted-foreground">Recolecta datos de clientes potenciales</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Analytics avanzados</span>
                    <p className="text-sm text-muted-foreground">Conversaciones y conversiones</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Soporte prioritario</span>
                    <p className="text-sm text-muted-foreground">WhatsApp directo y respuesta rápida</p>
                  </div>
                </li>
              </ul>
              <Link href="/auth/sign-up" className="w-full">
                <Button className="w-full" size="lg">
                  Probar Gratis 7 Días
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Plan A Medida */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">A Medida</CardTitle>
              <CardDescription>Soluciones personalizadas para empresas</CardDescription>
              <div className="mt-6">
                <span className="text-4xl font-bold">Consultar</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Diseño 100% personalizado</span>
                    <p className="text-sm text-muted-foreground">Adaptado a tu marca y necesidades</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Funcionalidades especiales</span>
                    <p className="text-sm text-muted-foreground">Catálogos, reservas, pagos online</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Integración con sistemas</span>
                    <p className="text-sm text-muted-foreground">CRM, inventarios, facturación</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Múltiples páginas</span>
                    <p className="text-sm text-muted-foreground">Sitio web completo con navegación</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Consultoría incluida</span>
                    <p className="text-sm text-muted-foreground">Estrategia digital personalizada</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Soporte dedicado</span>
                    <p className="text-sm text-muted-foreground">Gerente de cuenta asignado</p>
                  </div>
                </li>
              </ul>
              <Button
                variant="outline"
                className="w-full bg-transparent"
                size="lg"
                onClick={() => {
                  const message =
                    "¡Hola! Me interesa el plan *A Medida*. ¿Podrían contarme más sobre las opciones disponibles y hacer una cotización personalizada?"
                  const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, "_blank")
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Consultar por WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">¿Cómo funciona la prueba gratuita?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Al registrarte, tienes acceso completo a todas las funciones del plan elegido por 7 días. No necesitas
                  tarjeta de crédito para empezar. Si decides continuar, puedes activar tu plan contactándonos por
                  WhatsApp.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">¿Puedo cambiar de plan después?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sí, puedes cambiar de plan en cualquier momento. Si necesitas más funciones, puedes actualizar a un
                  plan superior. Si quieres reducir, también es posible al final de tu período de facturación actual.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">¿Cómo se realizan los pagos?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Los pagos se realizan a través de WhatsApp para mayor comodidad. Te enviamos los datos de
                  transferencia o puedes pagar con tarjeta a través de un enlace seguro. También aceptamos pagos en
                  efectivo en algunas ubicaciones.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">¿Qué pasa si no pago después del trial?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Tu página se pausará automáticamente y mostrará un mensaje de "Sitio en pausa" a los visitantes. Tus
                  datos se conservan por 30 días, así que puedes reactivar tu plan cuando quieras sin perder nada.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">¿Incluye dominio propio?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Todos los planes incluyen una URL personalizada en nuestro dominio (tudominio.com/tu-negocio). Si
                  quieres tu propio dominio (.com, .mx, etc.), podemos ayudarte a configurarlo por un costo adicional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Final */}
        <div className="text-center mt-16 p-8 bg-muted/30 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">¿Tienes dudas? ¡Hablemos!</h3>
          <p className="text-muted-foreground mb-6">
            Nuestro equipo está listo para ayudarte a elegir el plan perfecto
          </p>
          <Button
            size="lg"
            onClick={() => {
              const message = "¡Hola! Tengo algunas preguntas sobre los planes de Crea Tendencia. ¿Podrían ayudarme?"
              const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
              window.open(whatsappUrl, "_blank")
            }}
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Contactar por WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
