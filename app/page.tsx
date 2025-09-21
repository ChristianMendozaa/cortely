"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Smartphone, Zap, Globe, MessageCircle, Palette, BarChart3 } from "lucide-react"
import Link from "next/link"
import ThemeToggle from "@/components/theme-toggle"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">PáginasFácil</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
              Características
            </Link>
            <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
              Precios
            </Link>
            <Link href="#examples" className="text-muted-foreground hover:text-foreground transition-colors">
              Ejemplos
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/auth/sign-in">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Iniciar Sesión
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button size="sm" className="text-xs sm:text-sm px-2 sm:px-4">
                Comenzar Gratis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            Prueba gratis por 7 días
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Crea tu página web profesional en <span className="text-primary">minutos</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Diseña, personaliza y publica tu página web sin conocimientos técnicos. Perfecto para negocios,
            emprendedores y profesionales.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/auth/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Comenzar Gratis
                <Zap className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="#examples">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                Ver Ejemplos
              </Button>
            </Link>
          </div>

          {/* Demo Preview */}
          <div className="relative max-w-3xl mx-auto">
            <div className="bg-card border rounded-lg p-1 shadow-2xl">
              <img
                src="/modern-website-preview.jpg"
                alt="Vista previa de página web creada"
                className="w-full rounded-md"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
              ¡En vivo!
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Todo lo que necesitas para triunfar online</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Herramientas profesionales diseñadas para hacer crecer tu negocio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <Smartphone className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Mobile-First</CardTitle>
                <CardDescription>
                  Diseños optimizados para móviles que se ven perfectos en cualquier dispositivo
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Palette className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Editor Visual</CardTitle>
                <CardDescription>
                  Edita textos e imágenes directamente haciendo clic. Sin complicaciones.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <MessageCircle className="w-10 h-10 text-primary mb-2" />
                <CardTitle>WhatsApp Integrado</CardTitle>
                <CardDescription>Conecta directamente con tus clientes a través de WhatsApp Business</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Globe className="w-10 h-10 text-primary mb-2" />
                <CardTitle>URL Personalizada</CardTitle>
                <CardDescription>Tu página en tu propio dominio: tudominio.com/tu-negocio</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Zap className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Publicación Instantánea</CardTitle>
                <CardDescription>Los cambios se publican al instante. Tu página siempre actualizada.</CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Analytics Básicos</CardTitle>
                <CardDescription>Conoce cuántas personas visitan tu página y hacen clic en WhatsApp</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planes que se adaptan a tu negocio</h2>
            <p className="text-xl text-muted-foreground">Comienza gratis y escala cuando estés listo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plan Página */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-2xl">Página</CardTitle>
                <CardDescription>Perfecto para empezar</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$29</span>
                  <span className="text-muted-foreground">/mes</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>1 página web profesional</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Editor visual intuitivo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>WhatsApp integrado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>URL personalizada</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Analytics básicos</span>
                  </li>
                </ul>
                <Link href="/auth/sign-up" className="w-full">
                  <Button className="w-full">Probar Gratis 7 Días</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Plan Página + Chatbot */}
            <Card className="relative border-primary shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Más Popular</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">Página + Chatbot</CardTitle>
                <CardDescription>Para negocios que quieren más</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">$49</span>
                  <span className="text-muted-foreground">/mes</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Todo del plan Página</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Chatbot inteligente 24/7</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Respuestas automáticas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Captura de leads</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Analytics avanzados</span>
                  </li>
                </ul>
                <Link href="/auth/sign-up" className="w-full">
                  <Button className="w-full">Probar Gratis 7 Días</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Plan A Medida */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">A Medida</CardTitle>
                <CardDescription>Soluciones personalizadas</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">Consultar</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Diseño 100% personalizado</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Funcionalidades especiales</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Integración con sistemas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Soporte prioritario</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-primary" />
                    <span>Consultoría incluida</span>
                  </li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => {
                    const message =
                      "¡Hola! Me interesa el plan *A Medida*. ¿Podrían contarme más sobre las opciones disponibles?"
                    const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                    window.open(whatsappUrl, "_blank")
                  }}
                >
                  Consultar por WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Todos los planes incluyen prueba gratuita de 7 días</p>
            <p className="text-sm text-muted-foreground">
              Sin permanencia • Cancela cuando quieras • Soporte en español
            </p>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Páginas reales creadas con PáginasFácil</h2>
            <p className="text-xl text-muted-foreground">Inspírate con estos ejemplos de nuestros usuarios</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img src="/restaurant-website.jpg" alt="Página de restaurante" className="w-full h-full object-cover" />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Restaurante La Cocina</h3>
                <p className="text-sm text-muted-foreground mb-3">Menú digital con pedidos por WhatsApp</p>
                <Link href="/s/demo-negocio" target="_blank">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver Página
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img
                  src="/beauty-salon-website.jpg"
                  alt="Página de salón de belleza"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Salón Bella Vista</h3>
                <p className="text-sm text-muted-foreground mb-3">Servicios de belleza con reservas online</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent" disabled>
                  Próximamente
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <div className="aspect-video bg-muted">
                <img
                  src="/fitness-trainer-website.jpg"
                  alt="Página de entrenador personal"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2">Coach Fitness Pro</h3>
                <p className="text-sm text-muted-foreground mb-3">Entrenamiento personalizado y planes</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent" disabled>
                  Próximamente
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para crear tu página web?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Únete a cientos de emprendedores que ya están creciendo online
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Comenzar Gratis Ahora
                <Zap className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto bg-transparent"
              onClick={() => {
                const message = "¡Hola! Me interesa crear mi página web. ¿Podrían ayudarme a elegir el mejor plan?"
                const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                window.open(whatsappUrl, "_blank")
              }}
            >
              Hablar por WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">PáginasFácil</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La forma más fácil de crear tu presencia online profesional.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground">
                    Características
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground">
                    Precios
                  </Link>
                </li>
                <li>
                  <Link href="#examples" className="hover:text-foreground">
                    Ejemplos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Centro de Ayuda
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Tutoriales
                  </Link>
                </li>
                <li>
                  <button
                    className="hover:text-foreground"
                    onClick={() => {
                      const message = "¡Hola! Necesito ayuda con PáginasFácil"
                      const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                      window.open(whatsappUrl, "_blank")
                    }}
                  >
                    WhatsApp
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Términos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 PáginasFácil. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
