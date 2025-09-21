"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PaymentButtons } from "@/components/payment-buttons"
import {
  Globe,
  Check,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  Building,
  Phone,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/auth-store"
import { useSitesStore } from "@/lib/sites-store"
import { useSubscriptionStore } from "@/lib/subscription-store"
import { AuthGuard } from "@/components/auth-guard"
import { validateNickname, validateWhatsApp } from "@/lib/utils/validation"
import { db } from "@/lib/simulate-db"

const STEPS = [
  { id: 1, title: "Plan", description: "Elige tu plan" },
  { id: 2, title: "Nickname", description: "URL personalizada" },
  { id: 3, title: "Plantilla", description: "Diseño base" },
  { id: 4, title: "Datos", description: "Información básica" },
]

export default function OnboardingPage() {
  return (
    <AuthGuard>
      <OnboardingContent />
    </AuthGuard>
  )
}

function OnboardingContent() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { createSite } = useSitesStore()
  const { subscription, loadSubscription } = useSubscriptionStore()

  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    plan: "page" as "page" | "page+chatbot" | "custom",
    nickname: "",
    template: "simple-v1" as "simple-v1" | "mei-hoff-v1" | "lawyer-v1" | "law-firm-v1" | "content-creator-v1",
    businessName: "",
    description: "",
    whatsapp: "",
    social: {
      instagram: "",
      facebook: "",
      twitter: "",
    },
  })

  const [nicknameStatus, setNicknameStatus] = useState<{
    isChecking: boolean
    isAvailable: boolean | null
    suggestions: string[]
  }>({
    isChecking: false,
    isAvailable: null,
    suggestions: [],
  })

  useEffect(() => {
    if (user) {
      loadSubscription(user.id)
    }
  }, [user, loadSubscription])

  const checkNickname = async (nickname: string) => {
    if (!nickname) {
      setNicknameStatus({ isChecking: false, isAvailable: null, suggestions: [] })
      return
    }

    const validation = validateNickname(nickname)
    if (!validation.isValid) {
      setError(validation.error || "Nickname inválido")
      setNicknameStatus({ isChecking: false, isAvailable: false, suggestions: [] })
      return
    }

    setNicknameStatus({ isChecking: true, isAvailable: null, suggestions: [] })
    setError("")

    // Simular delay de verificación
    await new Promise((resolve) => setTimeout(resolve, 500))

    const isAvailable = db.isNicknameAvailable(nickname)
    const suggestions = isAvailable ? [] : db.generateNicknameSuggestions(nickname)

    setNicknameStatus({
      isChecking: false,
      isAvailable,
      suggestions,
    })

    if (!isAvailable) {
      setError("Este nickname no está disponible")
    }
  }

  const handleNicknameChange = (value: string) => {
    const cleanValue = value.toLowerCase().replace(/[^a-z0-9-]/g, "")
    setFormData({ ...formData, nickname: cleanValue })

    // Debounce la verificación
    const timeoutId = setTimeout(() => {
      checkNickname(cleanValue)
    }, 300)

    return () => clearTimeout(timeoutId)
  }

  const handleNext = async () => {
    setError("")

    if (currentStep === 1) {
      // Validar plan
      if (!formData.plan) {
        setError("Selecciona un plan")
        return
      }
      setCurrentStep(2)
    } else if (currentStep === 2) {
      // Validar nickname
      if (!formData.nickname) {
        setError("Ingresa un nickname")
        return
      }

      if (!nicknameStatus.isAvailable) {
        setError("El nickname no está disponible")
        return
      }

      setCurrentStep(3)
    } else if (currentStep === 3) {
      // Validar plantilla (solo hay una por ahora)
      setCurrentStep(4)
    } else if (currentStep === 4) {
      // Validar datos básicos y crear sitio
      if (!formData.businessName) {
        setError("Ingresa el nombre de tu negocio")
        return
      }

      if (!formData.description) {
        setError("Ingresa una descripción")
        return
      }

      if (formData.whatsapp) {
        const whatsappValidation = validateWhatsApp(formData.whatsapp)
        if (!whatsappValidation.isValid) {
          setError(whatsappValidation.error || "WhatsApp inválido")
          return
        }
      }

      await createSiteAndFinish()
    }
  }

  const createSiteAndFinish = async () => {
    if (!user) return

    setIsLoading(true)

    try {
      const newSite = await createSite({
        ownerId: user.id,
        nickname: formData.nickname,
        template: formData.template,
        status: "draft",
        data: {
          name: formData.businessName,
          description: formData.description,
          whatsapp: formData.whatsapp,
          social: formData.social,
          content: {
            hero: {
              title: `Bienvenido a ${formData.businessName}`,
              subtitle: formData.description,
              ctaText: "Contactar por WhatsApp",
              ctaWhatsapp: formData.whatsapp || "+1234567890",
            },
            about: {
              title: "Sobre Nosotros",
              content: `${formData.businessName} se dedica a brindar los mejores productos y servicios. ${formData.description}`,
            },
            services: {
              title: "Nuestros Servicios",
              items: [
                {
                  id: "1",
                  title: "Servicio Principal",
                  description: "Descripción de tu servicio principal",
                  price: "$99",
                },
                {
                  id: "2",
                  title: "Servicio Adicional",
                  description: "Descripción de tu servicio adicional",
                  price: "$49",
                },
              ],
            },
            contact: {
              title: "Contáctanos",
              whatsapp: formData.whatsapp || "+1234567890",
              email: user.email,
            },
          },
        },
      })

      // Crear evento de creación
      db.createEvent({
        siteId: newSite.id,
        type: "created",
        payload: { template: formData.template, plan: formData.plan },
      })

      router.push(`/app/sites/${newSite.id}/editor`)
    } catch (error) {
      setError("Error al crear el sitio. Inténtalo de nuevo.")
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setError("")
    }
  }

  const progress = (currentStep / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">PáginasFácil</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Paso {currentStep} de {STEPS.length}
            </div>
            {subscription?.status === "trial" && <Badge variant="secondary">Prueba gratuita activa</Badge>}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {STEPS.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-2 ${
                  step.id <= currentStep ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step.id < currentStep
                      ? "bg-primary text-primary-foreground"
                      : step.id === currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id < currentStep ? <Check className="w-4 h-4" /> : step.id}
                </div>
                <div className="hidden sm:block">
                  <div className="font-medium text-sm">{step.title}</div>
                  <div className="text-xs text-muted-foreground">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card>
          <CardHeader>
            <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
            <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Step 1: Plan Selection */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid gap-4">
                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.plan === "page" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, plan: "page" })}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">Página</h3>
                        <p className="text-sm text-muted-foreground">Perfecto para empezar</p>
                        <p className="text-lg font-bold mt-1">$29/mes</p>
                      </div>
                      <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.plan === "page" && <div className="w-2 h-2 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.plan === "page+chatbot"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, plan: "page+chatbot" })}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">Página + Chatbot</h3>
                          <Badge variant="secondary" className="text-xs">
                            Popular
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Para negocios que quieren más</p>
                        <p className="text-lg font-bold mt-1">$49/mes</p>
                      </div>
                      <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.plan === "page+chatbot" && <div className="w-2 h-2 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.plan === "custom"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, plan: "custom" })}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">A Medida</h3>
                        <p className="text-sm text-muted-foreground">Soluciones personalizadas</p>
                        <p className="text-lg font-bold mt-1">Consultar</p>
                      </div>
                      <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.plan === "custom" && <div className="w-2 h-2 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-medium mb-3">¿Cómo quieres continuar?</h4>
                  <PaymentButtons
                    plan={formData.plan}
                    showTrialOption={formData.plan !== "custom"}
                    onTrialStart={() => {
                      // Continue to next step after trial starts
                      setCurrentStep(2)
                    }}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Nickname */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nickname">Nickname para tu URL</Label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">midominio.com/</span>
                    <div className="relative flex-1">
                      <Input
                        id="nickname"
                        type="text"
                        placeholder="mi-negocio"
                        value={formData.nickname}
                        onChange={(e) => handleNicknameChange(e.target.value)}
                        className={
                          nicknameStatus.isAvailable === false
                            ? "border-destructive"
                            : nicknameStatus.isAvailable === true
                              ? "border-primary"
                              : ""
                        }
                      />
                      {nicknameStatus.isChecking && (
                        <div className="absolute right-3 top-3">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                        </div>
                      )}
                      {nicknameStatus.isAvailable === true && (
                        <Check className="absolute right-3 top-3 h-4 w-4 text-primary" />
                      )}
                      {nicknameStatus.isAvailable === false && (
                        <AlertCircle className="absolute right-3 top-3 h-4 w-4 text-destructive" />
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Solo minúsculas, números y guiones. Entre 3 y 20 caracteres.
                  </p>
                </div>

                {nicknameStatus.isAvailable === true && (
                  <Alert>
                    <Check className="h-4 w-4" />
                    <AlertDescription>¡Perfecto! Este nickname está disponible.</AlertDescription>
                  </Alert>
                )}

                {nicknameStatus.suggestions.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Sugerencias disponibles:</p>
                    <div className="flex flex-wrap gap-2">
                      {nicknameStatus.suggestions.map((suggestion) => (
                        <Button
                          key={suggestion}
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setFormData({ ...formData, nickname: suggestion })
                            checkNickname(suggestion)
                          }}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Template */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-muted-foreground mb-6">Elige la plantilla que mejor se adapte a tu negocio</p>
                </div>

                <div className="grid gap-4">
                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.template === "simple-v1"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, template: "simple-v1" })}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                        <Smartphone className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Simple v1</h3>
                        <p className="text-sm text-muted-foreground">
                          Diseño limpio y profesional, optimizado para móviles
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>✓ Responsive</span>
                          <span>✓ WhatsApp integrado</span>
                          <span>✓ Editor visual</span>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.template === "simple-v1" && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.template === "mei-hoff-v1"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, template: "mei-hoff-v1" })}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Globe className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Artista/Creador</h3>
                        <p className="text-sm text-muted-foreground">
                          Perfecto para artistas, músicos y creadores de contenido
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>✓ Galería de fotos</span>
                          <span>✓ Redes sociales</span>
                          <span>✓ Media integrado</span>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.template === "mei-hoff-v1" && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.template === "content-creator-v1"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, template: "content-creator-v1" })}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                        <Globe className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Creador de Contenido</h3>
                        <p className="text-sm text-muted-foreground">
                          Moderno y vibrante para influencers, YouTubers y TikTokers
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>✓ Métricas de redes</span>
                          <span>✓ Paquetes de colaboración</span>
                          <span>✓ Contenido destacado</span>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.template === "content-creator-v1" && (
                          <div className="w-3 h-3 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.template === "lawyer-v1"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, template: "lawyer-v1" })}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-black rounded-lg flex items-center justify-center">
                        <Building className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Abogado Individual</h3>
                        <p className="text-sm text-muted-foreground">
                          Diseño profesional y sobrio para abogados independientes
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>✓ Estética profesional</span>
                          <span>✓ Testimonios</span>
                          <span>✓ Formulario contacto</span>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.template === "lawyer-v1" && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      formData.template === "law-firm-v1"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setFormData({ ...formData, template: "law-firm-v1" })}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-slate-800 via-gray-900 to-black rounded-lg flex items-center justify-center">
                        <Building className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">Firma de Abogados</h3>
                        <p className="text-sm text-muted-foreground">
                          Plantilla corporativa para firmas legales y bufetes
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>✓ Equipo completo</span>
                          <span>✓ Casos de éxito</span>
                          <span>✓ Áreas de práctica</span>
                        </div>
                      </div>
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        {formData.template === "law-firm-v1" && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Business Data */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Nombre de tu negocio *</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="businessName"
                      type="text"
                      placeholder="Mi Negocio Increíble"
                      className="pl-10"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descripción *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe brevemente qué hace tu negocio..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp (opcional)</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="whatsapp"
                      type="tel"
                      placeholder="+52 1234567890"
                      className="pl-10"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">Incluye el código de país (ej: +52 para México)</p>
                </div>

                <div className="space-y-4">
                  <Label>Redes sociales (opcional)</Label>

                  <div className="space-y-3">
                    <div className="relative">
                      <Instagram className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="@tu_instagram"
                        className="pl-10"
                        value={formData.social.instagram}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            social: { ...formData.social, instagram: e.target.value },
                          })
                        }
                      />
                    </div>

                    <div className="relative">
                      <Facebook className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="tu_facebook"
                        className="pl-10"
                        value={formData.social.facebook}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            social: { ...formData.social, facebook: e.target.value },
                          })
                        }
                      />
                    </div>

                    <div className="relative">
                      <Twitter className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="text"
                        placeholder="@tu_twitter"
                        className="pl-10"
                        value={formData.social.twitter}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            social: { ...formData.social, twitter: e.target.value },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1 || isLoading}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>

              <Button onClick={handleNext} disabled={isLoading}>
                {isLoading ? (
                  "Creando sitio..."
                ) : currentStep === STEPS.length ? (
                  "Crear Mi Sitio"
                ) : (
                  <>
                    Siguiente
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
