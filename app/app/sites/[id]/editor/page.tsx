"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useSitesStore } from "@/lib/sites-store"
import { useSubscriptionStore } from "@/lib/subscription-store"
import { SimpleV1Template } from "@/components/templates/simple-v1"
import { MeiHoffV1Template } from "@/components/templates/mei-hoff-v1"
import { LawyerV1Template } from "@/components/templates/lawyer-v1" // Importando nueva plantilla de abogado
import { LawFirmV1Template } from "@/components/templates/law-firm-v1" // Importando nueva plantilla de firma de abogados
import ContentCreatorTemplate from "@/components/templates/content-creator-v1" // Added import for content creator template
import { ThemeToggle } from "@/components/theme-toggle"
import { useTrialLimits } from "@/lib/utils/trial-limits"
import { db } from "@/lib/simulate-db"
import type { Site } from "@/lib/simulate-db"

const EyeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
)

const SaveIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
    />
  </svg>
)

const GlobeIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9"
    />
  </svg>
)

const ArrowLeftIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
  </svg>
)

const SmartphoneIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z"
    />
  </svg>
)

const MonitorIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const AlertCircleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
)

const MessageCircleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
)

function TemplateRenderer({
  site,
  isEditing,
  onUpdate,
}: { site: Site; isEditing: boolean; onUpdate: (updates: Partial<Site["data"]>) => void }) {
  console.log("[v0] Rendering template:", site.template)

  switch (site.template) {
    case "simple-v1":
      return <SimpleV1Template site={site} isEditing={isEditing} onUpdate={onUpdate} />
    case "mei-hoff-v1":
      return <MeiHoffV1Template site={site} isEditing={isEditing} onUpdate={onUpdate} />
    case "lawyer-v1": // Agregando caso para plantilla de abogado
      return <LawyerV1Template site={site} isEditing={isEditing} onUpdate={onUpdate} />
    case "law-firm-v1": // Agregando caso para plantilla de firma de abogados
      return <LawFirmV1Template site={site} isEditing={isEditing} onUpdate={onUpdate} />
    case "content-creator-v1": // Added case for content creator template
      return <ContentCreatorTemplate site={site} isEditing={isEditing} onUpdate={onUpdate} />
    default:
      console.log("[v0] Unknown template type, falling back to simple-v1:", site.template)
      return <SimpleV1Template site={site} isEditing={isEditing} onUpdate={onUpdate} />
  }
}

export default function EditorPage() {
  return (
    <AuthGuard>
      <EditorContent />
    </AuthGuard>
  )
}

function EditorContent() {
  const router = useRouter()
  const params = useParams()
  const siteId = params.id as string

  const { user } = useAuthStore()
  const { sites, updateSite, setCurrentSite, currentSite } = useSitesStore()
  const { subscription } = useSubscriptionStore()
  const { isInTrial, canPublishSite, getTrialLimitMessage, getRemainingTrialDays } = useTrialLimits()

  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [previewMode, setPreviewMode] = useState<"mobile" | "desktop">("mobile")
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  // Cargar sitio
  useEffect(() => {
    if (!user) return

    console.log("[v0] Loading site with ID:", siteId)
    const site = sites.find((s) => s.id === siteId) || db.getSiteById(siteId)
    if (!site) {
      console.log("[v0] Site not found, redirecting to dashboard")
      router.push("/app")
      return
    }

    if (site.ownerId !== user.id) {
      console.log("[v0] User doesn't own this site, redirecting")
      router.push("/app")
      return
    }

    console.log("[v0] Setting current site:", site)
    setCurrentSite(site)
  }, [siteId, sites, user, router, setCurrentSite])

  const handleSiteUpdate = (updates: Partial<Site["data"]>) => {
    if (!currentSite) return

    const updatedSite = {
      ...currentSite,
      data: updates,
    }

    setCurrentSite(updatedSite)
    setHasUnsavedChanges(true)
    setError("")
    setSuccessMessage("")
  }

  const handleSave = async () => {
    if (!currentSite || !hasUnsavedChanges) return

    setIsSaving(true)
    setError("")

    try {
      await updateSite(currentSite.id, {
        data: currentSite.data,
        status: "draft",
      })

      setHasUnsavedChanges(false)
      setSuccessMessage("Los cambios son borrador hasta que publiques")

      // Limpiar mensaje después de 3 segundos
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (error) {
      setError("Error al guardar los cambios")
    } finally {
      setIsSaving(false)
    }
  }

  const handlePublish = async () => {
    if (!currentSite) return

    if (!canPublishSite) {
      setError(getTrialLimitMessage("publish"))
      return
    }

    // Verificar si puede publicar (trial activo o suscripción activa)
    if (isInTrial && getRemainingTrialDays() <= 0) {
      setError("Tu prueba gratuita ha expirado. Activa tu plan para publicar.")
      return
    }

    if (!isInTrial && subscription?.status !== "active") {
      setError("Necesitas una suscripción activa para publicar.")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      // Guardar cambios primero si hay cambios sin guardar
      if (hasUnsavedChanges) {
        await updateSite(currentSite.id, {
          data: currentSite.data,
          status: "published",
        })
      } else {
        await updateSite(currentSite.id, {
          status: "published",
        })
      }

      // Crear evento de publicación
      db.createEvent({
        siteId: currentSite.id,
        type: "published",
        payload: { publishedAt: new Date() },
      })

      setHasUnsavedChanges(false)
      setSuccessMessage(`¡Sitio publicado! Tu página está online en midominio.com/${currentSite.nickname}`)

      // Limpiar mensaje después de 5 segundos
      setTimeout(() => setSuccessMessage(""), 5000)
    } catch (error) {
      setError("Error al publicar el sitio")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePreview = () => {
    if (!currentSite) return
    window.open(`/s/${currentSite.nickname}`, "_blank")
  }

  if (!currentSite) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  const trialDaysLeft = getRemainingTrialDays()

  return (
    <div className="min-h-screen bg-background">
      {/* Editor Header */}
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <Link
              href="/app"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <ArrowLeftIcon />
              <span className="hidden md:inline">Volver al dashboard</span>
            </Link>

            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            <div className="min-w-0 flex-1">
              <h1 className="font-semibold truncate">{currentSite.data.name}</h1>
              <p className="text-sm text-muted-foreground truncate">midominio.com/{currentSite.nickname}</p>
            </div>

            <Badge variant={currentSite.status === "published" ? "default" : "secondary"} className="flex-shrink-0">
              {currentSite.status === "published" ? "Publicado" : "Borrador"}
            </Badge>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {/* Preview Mode Toggle */}
            <div className="hidden lg:flex items-center gap-1 bg-muted rounded-lg p-1">
              <Button
                variant={previewMode === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewMode("mobile")}
                className="h-8 px-3"
              >
                <SmartphoneIcon />
              </Button>
              <Button
                variant={previewMode === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setPreviewMode("desktop")}
                className="h-8 px-3"
              >
                <MonitorIcon />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            {/* Actions */}
            <Button variant="outline" size="sm" onClick={handlePreview}>
              <EyeIcon />
              <span className="hidden lg:inline ml-2">Previsualizar</span>
            </Button>

            <Button variant="outline" size="sm" onClick={handleSave} disabled={!hasUnsavedChanges || isSaving}>
              <SaveIcon />
              <span className="hidden sm:inline ml-2">{isSaving ? "Guardando..." : "Guardar"}</span>
            </Button>

            <Button size="sm" onClick={handlePublish} disabled={isLoading || !canPublishSite}>
              <GlobeIcon />
              <span className="hidden sm:inline ml-2">{isLoading ? "Publicando..." : "Publicar"}</span>
            </Button>

            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Trial Banner */}
      {isInTrial && (
        <div className="bg-primary/10 border-b">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <AlertCircleIcon className="flex-shrink-0" />
                <span className="text-sm font-medium truncate">
                  Te quedan {trialDaysLeft} días de prueba gratuita
                  {trialDaysLeft <= 3 && " - ¡Activa tu plan pronto!"}
                </span>
              </div>
              <Button
                size="sm"
                className="flex-shrink-0"
                onClick={() => {
                  const message = `¡Hola! Quiero activar mi plan para ${currentSite.data.name} (${currentSite.nickname}). Mi email es ${user?.email}`
                  const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                  window.open(whatsappUrl, "_blank")
                }}
              >
                <MessageCircleIcon />
                <span className="hidden sm:inline ml-2">Activar por WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      {error && (
        <div className="container mx-auto px-4 pt-4">
          <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      )}

      {successMessage && (
        <div className="container mx-auto px-4 pt-4">
          <Alert>
            <CheckIcon />
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Editor Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Instructions Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Editor Visual</CardTitle>
                <CardDescription>Haz clic en cualquier texto o imagen para editarlo</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Cómo usar el editor:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Haz clic en textos para editarlos</li>
                    <li>• Presiona Enter para guardar</li>
                    <li>• Presiona Escape para cancelar</li>
                    <li>• Los cambios se guardan como borrador</li>
                    <li>• Usa "Publicar" para hacer visible tu sitio</li>
                  </ul>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Estado del sitio:</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Plantilla:</span>
                      <Badge variant="outline">{currentSite.template}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Estado:</span>
                      <Badge variant={currentSite.status === "published" ? "default" : "secondary"}>
                        {currentSite.status === "published" ? "Publicado" : "Borrador"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Cambios sin guardar:</span>
                      <Badge variant={hasUnsavedChanges ? "destructive" : "secondary"}>
                        {hasUnsavedChanges ? "Sí" : "No"}
                      </Badge>
                    </div>
                    {isInTrial && (
                      <div className="flex items-center justify-between text-sm">
                        <span>Trial:</span>
                        <Badge variant="secondary">{trialDaysLeft} días restantes</Badge>
                      </div>
                    )}
                  </div>
                </div>

                {isInTrial && !canPublishSite && (
                  <>
                    <Separator />
                    <Alert>
                      <AlertCircleIcon />
                      <AlertDescription className="text-xs">{getTrialLimitMessage("publish")}</AlertDescription>
                    </Alert>
                  </>
                )}

                {currentSite.status === "published" && (
                  <>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Tu sitio está online:</h4>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-start bg-transparent"
                        onClick={() => window.open(`/s/${currentSite.nickname}`, "_blank")}
                      >
                        <ExternalLinkIcon />
                        <span className="ml-2">midominio.com/{currentSite.nickname}</span>
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Preview Area */}
          <div className="flex-1">
            <div
              className={`mx-auto bg-white rounded-lg shadow-lg overflow-hidden ${
                previewMode === "mobile" ? "max-w-sm" : "max-w-none"
              }`}
            >
              <TemplateRenderer site={currentSite} isEditing={true} onUpdate={handleSiteUpdate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
