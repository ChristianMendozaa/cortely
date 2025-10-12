"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
// import { PaymentButtons } from "@/components/payment-buttons"
import { Globe, Check, AlertCircle, ArrowRight, ArrowLeft, Building, HelpCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/lib/auth-store"
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { AuthGuard } from "@/components/auth-guard"
import { validateNickname } from "@/lib/utils/validation"
import { pagesApi } from "@/lib/api/pages"
import { SubscriptionGuard } from "@/components/subscriptions/suscription-guard"

// ─────────────────────────────────────────────────────────────
// Si en el futuro agregas shadcn/ui hover-card, puedes volver a usarlo.
// De momento usamos un componente local sin dependencias: NicknameHelp.
// ─────────────────────────────────────────────────────────────

const STEPS = [
  { id: 1, title: "Nickname", description: "URL personalizada" },
  { id: 2, title: "Plantilla", description: "Diseño base" },
]


export default function OnboardingPage() {
  return (
     <AuthGuard>
      <SubscriptionGuard>
        <OnboardingContent />
      </SubscriptionGuard>
    </AuthGuard>
  )
}

function OnboardingContent() {
  const router = useRouter()
  const { user } = useAuthStore()
  const { subscription, loadSubscription } = useSubscriptionStore()

  const [currentStep, setCurrentStep] = React.useState(1)
  const [isLoading, setIsLoading] = React.useState(false)
  const [error, setError] = React.useState("")

  const debounceRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const [formData, setFormData] = React.useState({
    plan: "page" as "page" | "page+chatbot" | "custom",
    nickname: "",
    template: "mei-hoff-v1" as "mei-hoff-v1" | "lawyer-v1" | "law-firm-v1" | "content-creator-v1",
    businessName: "",
    description: "",
    whatsapp: "",
    social: {
      instagram: "",
      facebook: "",
      twitter: "",
    },
  })
  const nicknameValidation = React.useMemo(
    () => validateNickname(formData.nickname),
    [formData.nickname]
  )
  const [nicknameStatus, setNicknameStatus] = React.useState<{
    isChecking: boolean
    isAvailable: boolean | null
    suggestions: string[]
  }>({
    isChecking: false,
    isAvailable: null,
    suggestions: [],
  })

  React.useEffect(() => {
    if (user) loadSubscription(user.uid)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [user, loadSubscription])

  const checkNickname = async (nickname: string) => {
    if (!nickname) {
      setNicknameStatus({ isChecking: false, isAvailable: null, suggestions: [] })
      return
    }

    const validation = validateNickname(nickname)
    if (!validation.isValid) {
      setError(validation.error || "Usa 3–20 caracteres: solo minúsculas, números y guiones. Sin espacios.")
      setNicknameStatus({ isChecking: false, isAvailable: false, suggestions: [] })
      return
    }

    setError("")
    setNicknameStatus((s) => ({ ...s, isChecking: true }))

    try {
      const res = await pagesApi.nicknameAvailability(nickname, true, 5)
      setNicknameStatus({
        isChecking: false,
        isAvailable: res.valid && res.available,
        suggestions: res.suggestions || [],
      })
      if (!res.available) {
        setError(
          res.reason === "taken"
            ? "Este nombre ya está en uso. Prueba con una variante o agrega un guion."
            : "Este nickname no es válido."
        )
      }
    } catch {
      setNicknameStatus({ isChecking: false, isAvailable: false, suggestions: [] })
      setError("No se pudo verificar el nickname. Intenta de nuevo.")
    }
  }

  const toSlug = (s: string) =>
    s
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/--+/g, "-")
      .slice(0, 20)

  const handleNicknameChange = (value: string) => {
    const cleanValue = toSlug(value)
    setFormData((prev) => ({ ...prev, nickname: cleanValue }))

    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => checkNickname(cleanValue), 300)
  }
  const handleNext = async () => {
    setError("")

    if (currentStep === 1) {
      // 1) vacío
      if (!formData.nickname) {
        setError("Ingresa un nickname")
        return
      }

      // 2) validación local inmediata
      if (!nicknameValidation.isValid) {
        setError(nicknameValidation.error || "Usa 3–20 caracteres: solo minúsculas, números y guiones. Sin espacios.")
        return
      }

      // 3) si aún se está verificando en el servidor
      if (nicknameStatus.isChecking) {
        setError("Estamos verificando la disponibilidad… espera un momento.")
        return
      }

      // 4) debe estar EXPRESAMENTE disponible
      if (nicknameStatus.isAvailable !== true) {
        setError("El nickname no está disponible")
        return
      }

      setCurrentStep(2)
      return
    }

    if (currentStep === 2) {
      await createSiteAndFinish()
    }
  }


  const createSiteAndFinish = async () => {
    if (!user) return
    setIsLoading(true)
    try {
      const page = await pagesApi.create({
        nickname: formData.nickname,
        blueprintId: formData.template,
      })
      router.push(`/app/sites/${page.id}/editor`)
    } catch {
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
            <span className="font-bold text-xl">Crea Tendencia</span>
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
                className={`flex items-center gap-2 ${step.id <= currentStep ? "text-primary" : "text-muted-foreground"}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step.id < currentStep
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

            {/* Step 1: Nickname */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="nickname" className="flex items-center gap-2">
                      Nickname (tu dirección web)
                      <NicknameHelp />
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Es el nombre que irá en tu URL. <strong>Sin espacios</strong>, solo minúsculas, números y guiones (3–20).
                    </p>
                  </div>

                  {nicknameStatus.isAvailable === true && (
                    <span className="inline-flex items-center gap-1 text-xs text-primary">
                      <Check className="h-4 w-4" /> disponible
                    </span>
                  )}
                  {nicknameStatus.isAvailable === false && (
                    <span className="inline-flex items-center gap-1 text-xs text-destructive">
                      <AlertCircle className="h-4 w-4" /> no disponible
                    </span>
                  )}
                </div>

                {/* Preview URL */}
                <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground" aria-live="polite">
                  <span className="font-mono break-all">
                    https://createndencia.app/<span className="text-foreground">{formData.nickname || "mi-negocio"}</span>
                  </span>
                </div>

                {/* Prefijo + input (mobile-first) */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-sm text-muted-foreground font-mono shrink-0">
                    https://createndencia.app/
                  </span>

                  <div className="relative flex-1 min-w-0">
                    <Input
                      id="nickname"
                      type="text"
                      inputMode="latin"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      placeholder="mi-negocio"
                      value={formData.nickname}
                      pattern="[a-z0-9-]{3,20}"
                      title="Usa solo minúsculas, números y guiones. 3–20 caracteres."
                      onKeyDown={(e) => {
                        if (e.key === " ") e.preventDefault()
                      }}
                      onInput={(e) => {
                        const target = e.currentTarget
                        const cleaned = toSlug(target.value)
                        if (target.value !== cleaned) target.value = cleaned
                      }}
                      onChange={(e) => handleNicknameChange(e.target.value)}
                      className={[
                        nicknameStatus.isAvailable === false ? "border-destructive focus-visible:ring-destructive" : "",
                        nicknameStatus.isAvailable === true ? "border-primary focus-visible:ring-primary" : "",
                      ].join(" ")}
                    />

                    {nicknameStatus.isChecking && (
                      <div className="absolute right-3 top-3">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary" />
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
                  Consejos: evita nombres muy largos, usa guiones para separar palabras (ej. <span className="font-mono">mi-estudio-legal</span>).
                </p>

                {nicknameStatus.isAvailable === true && (
                  <Alert>
                    <Check className="h-4 w-4" />
                    <AlertDescription>¡Perfecto! Este nickname está disponible.</AlertDescription>
                  </Alert>
                )}

                {nicknameStatus.suggestions.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Sugerencias disponibles</p>
                    <div className="flex flex-wrap gap-2">
                      {nicknameStatus.suggestions.map((suggestion) => (
                        <Button
                          key={suggestion}
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, nickname: suggestion }))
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

            {/* Step 2: Template */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-muted-foreground mb-6">Elige la plantilla que mejor se adapte a tu negocio</p>
                </div>

                <div className="grid gap-4">
                 {/* <TemplateCard
                    active={formData.template === "mei-hoff-v1"}
                    onClick={() => setFormData({ ...formData, template: "mei-hoff-v1" })}
                    title="Artista/Creador"
                    subtitle="Perfecto para artistas, músicos y creadores de contenido"
                    bullets={["Galería de fotos", "Redes sociales", "Media integrado"]}
                    badgeIcon={<Globe className="w-8 h-8 text-white" />}
                    badgeClass="from-purple-500 to-pink-500"
                  />

                  <TemplateCard
                    active={formData.template === "content-creator-v1"}
                    onClick={() => setFormData({ ...formData, template: "content-creator-v1" })}
                    title="Creador de Contenido"
                    subtitle="Moderno y vibrante para influencers, YouTubers y TikTokers"
                    bullets={["Métricas de redes", "Paquetes de colaboración", "Contenido destacado"]}
                    badgeIcon={<Globe className="w-8 h-8 text-white" />}
                    badgeClass="from-purple-600 to-pink-600"
                  />*/}

                  <TemplateCard
                    active={formData.template === "lawyer-v1"}
                    onClick={() => setFormData({ ...formData, template: "lawyer-v1" })}
                    title="Abogado Individual"
                    subtitle="Diseño profesional y sobrio para abogados independientes"
                    bullets={["Estética profesional", "Testimonios", "Formulario contacto"]}
                    badgeIcon={<Building className="w-8 h-8 text-white" />}
                    badgeClass="from-gray-800 to-black"
                    dark
                  />

                  <TemplateCard
                    active={formData.template === "law-firm-v1"}
                    onClick={() => setFormData({ ...formData, template: "law-firm-v1" })}
                    title="Firma de Abogados"
                    subtitle="Plantilla corporativa para firmas legales y bufetes"
                    bullets={["Equipo completo", "Casos de éxito", "Áreas de práctica"]}
                    badgeIcon={<Building className="w-8 h-8 text-white" />}
                    badgeClass="from-slate-800 via-gray-900 to-black"
                    dark
                  />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1 || isLoading}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Anterior
              </Button>

              <Button
                onClick={handleNext}
                disabled={
                  isLoading ||
                  (currentStep === 1 && (
                    !formData.nickname ||
                    !nicknameValidation.isValid ||
                    nicknameStatus.isChecking ||
                    nicknameStatus.isAvailable !== true
                  ))
                }
              >
                {isLoading ? (
                  "Creando sitio..."
                ) : currentStep === STEPS.length ? (
                  "Crear Mi Sitio"
                ) : (
                  <>
                    {currentStep === 1 && nicknameStatus.isChecking ? "Verificando..." : "Siguiente"}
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

/** Ayuda sin dependencias externas (popover simple con estado local) */
function NicknameHelp() {
  const [open, setOpen] = React.useState(false)
  const btnRef = React.useRef<HTMLButtonElement | null>(null)

  React.useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!btnRef.current) return
      const target = e.target as Node
      if (!btnRef.current.parentElement?.contains(target)) setOpen(false)
    }
    document.addEventListener("click", onDocClick)
    return () => document.removeEventListener("click", onDocClick)
  }, [])

  return (
    <div className="relative inline-block">
      <button
        ref={btnRef}
        type="button"
        aria-label="¿Qué es el nickname?"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center rounded-full p-1 hover:bg-muted"
      >
        <HelpCircle className="h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Ayuda sobre nickname"
          className="absolute z-50 mt-2 w-80 rounded-md border bg-popover text-popover-foreground shadow-md p-3 text-sm"
        >
          <p className="mb-2">
            El <strong>nickname</strong> es el nombre que aparecerá en tu dirección web:
          </p>
          <div className="rounded-md bg-muted px-2 py-1 font-mono text-xs break-all">
            https://createndencia.app/<span className="text-foreground">tu-nombre</span>
          </div>
          <ul className="mt-2 list-disc pl-4 space-y-1 text-xs text-muted-foreground">
            <li>Sin espacios ni mayúsculas</li>
            <li>Usa guiones para separar palabras</li>
            <li>Solo letras, números y guiones</li>
          </ul>
        </div>
      )}
    </div>
  )
}

/** Card reutilizable para plantillas */
function TemplateCard({
  active,
  onClick,
  title,
  subtitle,
  bullets,
  badgeIcon,
  badgeClass,
  dark,
}: {
  active: boolean
  onClick: () => void
  title: string
  subtitle: string
  bullets: string[]
  badgeIcon: React.ReactNode
  badgeClass: string
  dark?: boolean
}) {
  return (
    <div
      className={`border rounded-lg p-4 cursor-pointer transition-colors ${active ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className={`w-16 h-16 bg-gradient-to-br ${badgeClass} rounded-lg flex items-center justify-center`}>
          {badgeIcon}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
            {bullets.map((b) => (
              <span key={b}>✓ {b}</span>
            ))}
          </div>
        </div>
        <div className={`w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center ${dark ? "bg-background" : ""}`}>
          {active && <div className="w-3 h-3 bg-primary rounded-full" />}
        </div>
      </div>
    </div>
  )
}
