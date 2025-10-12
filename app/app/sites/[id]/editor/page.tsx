"use client"

import { useState, useEffect, useCallback, useMemo, useRef } from "react"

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
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { MeiHoffV1Template } from "@/components/blueprints/mei-hoff-v1"
import { LawyerV1Template } from "@/components/blueprints/lawyer-v1" // Importando nueva plantilla de abogado
import { LawFirmV1Template } from "@/components/blueprints/law-firm-v1" // Importando nueva plantilla de firma de abogados
import ContentCreatorTemplate from "@/components/blueprints/content-creator-v1" // Added import for content creator template
import { ThemeToggle } from "@/components/theme-toggle"
import { useTrialLimits } from "@/lib/utils/trial-limits"

import { fetchDraftByPageId, putDraft, publishPage } from "@/lib/pages-api"
import { pageDraftToSite, type Site } from "@/lib/site-adapter"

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

// ---------------- renderer ----------------
function TemplateRenderer({
  site,
  isEditing,
  onUpdate,
}: { site: Site; isEditing: boolean; onUpdate: (updates: Partial<Site["data"]>) => void }) {
  switch (site.template) {
    case "mei-hoff-v1":
      return <MeiHoffV1Template site={site as any} isEditing={isEditing} onUpdate={onUpdate} />
    case "lawyer-v1":
      return <LawyerV1Template site={site as any} isEditing={isEditing} onUpdate={onUpdate} />
    case "law-firm-v1":
      return <LawFirmV1Template site={site as any} isEditing={isEditing} onUpdate={onUpdate} />
    case "content-creator-v1":
      return <ContentCreatorTemplate site={site as any} isEditing={isEditing} onUpdate={onUpdate} />
    default:
      return <MeiHoffV1Template site={site as any} isEditing={isEditing} onUpdate={onUpdate} />
  }
}
function SaveStateBadge({ state }: { state: "idle" | "dirty" | "saving" | "saved" | "error" }) {
  let label = "Guardado"
  if (state === "saving") label = "Guardando…"
  else if (state === "dirty") label = "Cambios sin guardar"
  else if (state === "error") label = "Error al guardar"

  return (
    <span
      className={[
        "hidden sm:inline text-xs rounded-full px-2 py-1 border",
        state === "saving" ? "border-primary text-primary" :
          state === "dirty" ? "border-destructive text-destructive" :
            state === "error" ? "border-destructive text-destructive" :
              "border-muted-foreground/30 text-muted-foreground"
      ].join(" ")}
      aria-live="polite"
    >
      {label}
    </span>
  )
}

function UnsavedBar({ onSave, saving }: { onSave: () => void; saving: boolean }) {
  return (
    <div className="bg-amber-50 border-t border-b border-amber-200 text-amber-900">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium">Tienes cambios sin guardar.</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={onSave} disabled={saving}>
            {saving ? "Guardando…" : "Guardar ahora"}
          </Button>
        </div>
      </div>
    </div>
  )
}

/** Tooltip simple sin dependencias (aparece al hover) */
function HelpBubble({ children, side = "left" }: { children: React.ReactNode; side?: "left" | "right" }) {
  return (
    <div className={[
      "pointer-events-none absolute top-full mt-2 w-64 rounded-md border bg-popover text-popover-foreground shadow-md p-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity",
      side === "right" ? "right-0" : "left-0"
    ].join(" ")}>
      {children}
    </div>
  )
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
  const pageId = params.id as string

  const { user } = useAuthStore()
  const { subscription } = useSubscriptionStore()
  const { isInTrial, canPublishSite, getTrialLimitMessage, getRemainingTrialDays } = useTrialLimits()

  const [currentSite, setCurrentSite] = useState<Site | null>(null)
  const [previewMode, setPreviewMode] = useState<"mobile" | "desktop">("desktop")
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [error, setError] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  // Estados de guardado para UI
  type SaveState = "idle" | "dirty" | "saving" | "saved" | "error"
  const [saveState, setSaveState] = useState<SaveState>("idle")
  const autoSaveRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Cargar draft real por pageId
  useEffect(() => {
    if (!user || !pageId) return
    let cancelled = false

      ; (async () => {
        try {
          setIsLoading(true)
          setError("")
          const resp = await fetchDraftByPageId(pageId)
          const site = pageDraftToSite(resp, user.uid)
          if (cancelled) return
          setCurrentSite(site)
          setHasUnsavedChanges(false)
          setSaveState("saved")
        } catch (e) {
          console.error(e)
          setError("No se pudo cargar el borrador de la página")
          router.push("/app")
        } finally {
          if (!cancelled) setIsLoading(false)
        }
      })()

    return () => { cancelled = true }
  }, [user, pageId, router])

  // Advertir al cerrar pestaña/recargar si hay cambios sin guardar
  useEffect(() => {
    // Empuja una entrada "sentinela" para poder capturar el primer back
    try {
      history.pushState({ editorGuard: true }, "", window.location.href)
    } catch { }

    const onPopState = () => {
      // Si hay cambios o se está guardando, pide confirmación
      if (hasUnsavedChanges || saveState === "saving" || saveState === "dirty") {
        const ok = window.confirm("Tienes cambios sin guardar. ¿Seguro que quieres salir del editor?")
        if (!ok) {
          // Cancelamos la navegación "rehaciendo" la entrada
          try {
            history.pushState({ editorGuard: true }, "", window.location.href)
          } catch { }
          return
        }
      }
      // Si confirma, dejamos que el navegador vuelva atrás normalmente
    }

    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [hasUnsavedChanges, saveState])

  // Helper de guardado (manual y automático)
  const saveDraft = async (dataToSave: Site["data"]) => {
    try {
      setIsSaving(true)
      setSaveState("saving")
      await putDraft(currentSite!.id, dataToSave)
      setHasUnsavedChanges(false)
      setSaveState("saved")
      setSuccessMessage("Cambios guardados como borrador")
      setTimeout(() => setSuccessMessage(""), 2500)
    } catch (e) {
      console.error(e)
      setError("Error al guardar los cambios")
      setSaveState("error")
      throw e
    } finally {
      setIsSaving(false)
    }
  }

  const scheduleAutoSave = (dataToSave: Site["data"]) => {
    if (autoSaveRef.current) clearTimeout(autoSaveRef.current)
    autoSaveRef.current = setTimeout(() => {
      saveDraft(dataToSave).catch(() => {/* error ya manejado */ })
    }, 1500) // debounce 1.5s
  }

  // Handler de actualizaciones desde la plantilla (ediciones en vivo)
  const handleSiteUpdate = (updates: Partial<Site["data"]>) => {
    if (!currentSite) return
    // merge seguro
    const merged = { ...currentSite.data, ...updates }
    setCurrentSite({ ...currentSite, data: merged })
    setHasUnsavedChanges(true)
    setSaveState("dirty")
    setError("")
    setSuccessMessage("")
    scheduleAutoSave(merged)
  }

  // Guardado manual (por botón)
  const handleSave = async () => {
    if (!currentSite || (!hasUnsavedChanges && saveState !== "error" && saveState !== "dirty")) return
    if (autoSaveRef.current) {
      clearTimeout(autoSaveRef.current)
      autoSaveRef.current = null
    }
    await saveDraft(currentSite.data)
  }

  const handlePublish = async () => {
    if (!currentSite) return

    // Bloqueo: no publicar con cambios sin guardar
    if (hasUnsavedChanges || saveState === "dirty" || saveState === "saving") {
      setError("Primero guarda los cambios antes de publicar.")
      return
    }

    // // Si quieres reactivar reglas de trial/suscripción:
    // if (!canPublishSite) {
    //   setError(getTrialLimitMessage("publish"))
    //   return
    // }
    // if (isInTrial && getRemainingTrialDays() <= 0) {
    //   setError("Tu prueba gratuita ha expirado. Activa tu plan para publicar.")
    //   return
    // }
    // if (!isInTrial && subscription?.status !== "active") {
    //   setError("Necesitas una suscripción activa para publicar.")
    //   return
    // }

    setIsLoading(true)
    setError("")
    try {
      const pub = await publishPage(currentSite.id)
      setCurrentSite({
        ...currentSite,
        status: "published",
        nickname: pub.nickname,
        template: pub.templateId,
      })
      setHasUnsavedChanges(false)
      setSaveState("saved")
      setSuccessMessage(`¡Sitio publicado! Tu página está online en https://createndencia.app/${pub.nickname}`)
      setTimeout(() => setSuccessMessage(""), 5000)
    } catch (e) {
      console.error(e)
      setError("Error al publicar el sitio")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePreview = () => {
    if (!currentSite) return
    window.open(`/${currentSite.nickname}`, "_blank")
  }

  // Confirmación al volver al dashboard si hay cambios
  const handleBackToDashboard = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (hasUnsavedChanges || saveState === "saving" || saveState === "dirty") {
      e.preventDefault()
      const ok = window.confirm("Tienes cambios sin guardar. ¿Seguro que quieres salir del editor?")
      if (ok) router.push("/app")
    }
  }

  if (!currentSite || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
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
              onClick={handleBackToDashboard}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <ArrowLeftIcon />
              <span className="md:hidden">Atrás</span>
              <span className="hidden md:inline">Volver al dashboard</span>
            </Link>


            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            <div className="min-w-0 flex-1">
              <h1 className="font-semibold truncate">{currentSite.data.name}</h1>
              <p className="text-sm text-muted-foreground truncate">https://createndencia.app/{currentSite.nickname}</p>
            </div>

            <Badge variant={currentSite.status === "published" ? "default" : "secondary"} className="flex-shrink-0">
              {currentSite.status === "published" ? "Publicado" : "Borrador"}
            </Badge>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            {/* Estado de guardado */}
            <SaveStateBadge state={saveState} />

            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            {/* Botón Guardar + tooltip */}
            <div className="relative group">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSave}
                disabled={(saveState !== "dirty" && saveState !== "error") || isSaving}
              >
                <SaveIcon />
                <span className="hidden sm:inline ml-2">
                  {isSaving ? "Guardando..." : "Guardar"}
                </span>
              </Button>
              <HelpBubble>
                <strong>Guardar</strong> almacena tus cambios como <em>borrador</em>.
                Tu sitio aún <u>no</u> es visible para tus visitantes.
              </HelpBubble>
            </div>

            {/* Botón Publicar + tooltip */}
            <div className="relative group">
              <Button
                size="sm"
                onClick={handlePublish}
                disabled={isLoading || !canPublishSite || hasUnsavedChanges || saveState === "dirty" || saveState === "saving"}
              >
                <GlobeIcon />
                <span className="hidden sm:inline ml-2">{isLoading ? "Publicando..." : "Publicar"}</span>
              </Button>
              <HelpBubble side="right">
                <strong>Publicar</strong> hace visibles los cambios a todos.
                Si ves este botón deshabilitado, <em>primero guarda</em> los cambios.
              </HelpBubble>
            </div>
          </div>
        </div>

        {/* Barra de "cambios sin guardar" */}
        {(hasUnsavedChanges || saveState === "dirty") && (
          <UnsavedBar onSave={handleSave} saving={isSaving} />
        )}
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
                  const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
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
          {/* Sidebar de instrucciones */}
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
                      <span>Guardado:</span>
                      <Badge variant={
                        saveState === "saving" ? "default"
                          : saveState === "dirty" ? "destructive"
                            : saveState === "error" ? "destructive"
                              : "secondary"
                      }>
                        {saveState === "saving" ? "Guardando…" :
                          saveState === "dirty" ? "Cambios sin guardar" :
                            saveState === "error" ? "Error" : "Guardado"}
                      </Badge>
                    </div>
                    {isInTrial && (
                      <div className="flex items-center justify-between text-sm">
                        <span>Trial:</span>
                        <Badge variant="secondary">{getRemainingTrialDays()} días restantes</Badge>
                      </div>
                    )}
                  </div>
                </div>

                {!canPublishSite && isInTrial && (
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
                        onClick={() => window.open(`/${currentSite.nickname}`, "_blank")}
                      >
                        <ExternalLinkIcon />
                        <span className="ml-2">https://createndencia.app/{currentSite.nickname}</span>
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Preview Area */}
          <div className="flex-1">
            <div className={`mx-auto bg-white rounded-lg shadow-lg overflow-hidden ${previewMode === "mobile" ? "max-w-sm" : "max-w-none"}`}>
              <TemplateRenderer site={currentSite} isEditing={true} onUpdate={handleSiteUpdate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
