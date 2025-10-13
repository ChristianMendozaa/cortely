"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Plus,
  Globe,
  Edit3,
  Eye,
  Trash2,
  MoreVertical,
  ExternalLink,
  AlertCircle,
  MessageCircle,
  BarChart3,
  User,
  LogOut,
  Settings,
  UploadCloud,
  FileText,
  Loader2,
  CheckCircle2,
  Bug,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"

// ✅ usa SIEMPRE /subscriptions/ (no “suscriptions”)
import { useSubscriptionStore } from "@/lib/subscriptions/store"
import { ThemeToggle } from "@/components/theme-toggle"
import { TrialBanner } from "@/components/trial-banner"
import { useTrialLimits } from "@/lib/utils/trial-limits"
import { usePagesDashboard } from "@/hooks/use-pages-dashboard"
import { Input } from "@/components/ui/input"
import Image from "next/image"

// ✅ corrige rutas a “subscriptions”
import PaywallModal from "@/components/subscriptions/paywall-modal"
import { isSubscriptionValid, daysLeft } from "@/lib/subscriptions/helpers"

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  )
}

function ProfessionalPhotoReminder() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem("pf_photo_reminder_dismissed")
    if (!dismissed) setVisible(true)
  }, [])

  if (!visible) return null

  return (
    <Alert className="mb-6">
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span>
          <strong>Recomendación previa:</strong> antes de crear tu página, ten lista una
          <strong> foto profesional</strong> (de buena calidad y fondo limpio) para subirla.
        </span>
        <div className="flex gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log("[PhotoReminder] Ver consejos (placeholder)")}
          >
            Ver consejos
          </Button>
          <Button
            size="sm"
            onClick={() => {
              localStorage.setItem("pf_photo_reminder_dismissed", "1")
              setVisible(false)
            }}
          >
            Entendido
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}

function DashboardContent() {
  const router = useRouter()
  const { user, signOut } = useAuthStore()
  const { subscription, loadSubscription, loading: subLoading, error: subError } = useSubscriptionStore()
  const { isInTrial, canCreateSite, getTrialLimitMessage } = useTrialLimits()
  const { pages: sites, loading, error: pagesError, remove } = usePagesDashboard()

  const [paywallOpen, setPaywallOpen] = useState(false)
  const [paywallInfo, setPaywallInfo] = useState<string | null>(null)

  const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; site: any | null }>({
    isOpen: false,
    site: null,
  })

  const [chatbotDialog, setChatbotDialog] = useState<{ isOpen: boolean; site: any | null }>({
    isOpen: false,
    site: null,
  })
  const [selectedPdf, setSelectedPdf] = useState<File | null>(null)
  const [isProcessingChatbot, setIsProcessingChatbot] = useState(false)
  const [processingLabel, setProcessingLabel] = useState<string>("")
  const [chatbotError, setChatbotError] = useState<string | null>(null)
  const [chatbotSuccess, setChatbotSuccess] = useState<string | null>(null)

  const [error, setError] = useState<string | null>(null)

  // ===== DEBUG =====
  const [showDebug, setShowDebug] = useState(false)
  const debug = (label: string, payload?: any) => {
    console.debug(`[Dashboard] ${label}`, payload ?? "")
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "d") setShowDebug((s) => !s)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])
  // ===== DEBUG =====

  // cargar suscripción al montar (cuando haya user)
  useEffect(() => {
  if (!user) return
  console.log("mount → loadSubscription() (user ok)", { uid: user.uid, email: user.email })
  Promise.resolve(loadSubscription()).catch((e) =>
    console.warn("[Dashboard] loadSubscription error:", e)
  )
}, [user, loadSubscription])


  // Refetch cuando vuelve el foco / visibilidad
  useEffect(() => {
    const onFocus = () => {
      if (!user) return
      debug("window focus → reload subscription")
      Promise.resolve(loadSubscription(user.uid)).catch(() => { })
    }
    const onVisibility = () => {
      if (!user) return
      if (document.visibilityState === "visible") {
        debug("visibilitychange: visible → reload subscription")

        Promise.resolve(loadSubscription(user.uid)).catch(() => { })
      }
    }
    window.addEventListener("focus", onFocus)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.removeEventListener("focus", onFocus)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [loadSubscription, user])

  // logs cuando cambie la sub o páginas
  useEffect(() => {
    debug("subscription updated", subscription)
    if (subError) console.warn("[Dashboard] subscription error:", subError)
  }, [subscription, subError])
  useEffect(() => {
    debug("sites updated", sites)
    if (pagesError) console.warn("[Dashboard] pages error:", pagesError)
  }, [sites, pagesError])

  const openChatbotDialog = (site: any) => {
    setSelectedPdf(null)
    setChatbotDialog({ isOpen: true, site })
  }

  const closeChatbotDialog = () => {
    if (isProcessingChatbot) return
    setChatbotDialog({ isOpen: false, site: null })
    setSelectedPdf(null)
    setProcessingLabel("")
    setChatbotError(null)
    setChatbotSuccess(null)
  }

  // 👉 límite de páginas: 1
  const reachedPagesLimit = (sites?.length || 0) >= 1

  const subValid = useMemo(() => {
    const v = isSubscriptionValid(subscription)
    debug("isSubscriptionValid()", { result: v, raw: subscription })
    return v
  }, [subscription])

  const handleCreateSite = () => {
    
    debug("handleCreateSite() called", {
      subValid,
      reachedPagesLimit,
      isInTrial,
      canCreateSite,
      sitesCount: sites?.length ?? 0,
    })

    if (!subValid) {
      setPaywallInfo(null)
      setPaywallOpen(true)
      debug("→ paywall (suscripción inválida/ausente)")
      return
    }
    if (reachedPagesLimit) {
      setPaywallInfo("Tu plan actual permite crear 1 página. Contáctanos si deseas ampliar el límite.")
      setPaywallOpen(true)
      debug("→ paywall (límite de páginas alcanzado)")
      return
    }
    if (!canCreateSite) {
      const msg = getTrialLimitMessage("create")
      setError(msg)
      debug("→ blocked by trial limits", { msg })
      return
    }
    debug("→ push /onboarding")
    router.push("/onboarding")
  }

  const onPdfSelect: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== "application/pdf") {
      setError("Por favor selecciona un archivo PDF.")
      return
    }
    setSelectedPdf(file)
  }

  const handleActivateOrAppend = async () => {
    if (!selectedPdf) {
      setChatbotError("Selecciona un PDF antes de continuar.")
      return
    }
    if (!chatbotDialog.site?.nickname) {
      setChatbotError("No se encontró el nickname del sitio.")
      return
    }

    setChatbotError(null)
    setChatbotSuccess(null)
    setProcessingLabel("Subiendo PDF… Esto puede tardar unos segundos.")
    setIsProcessingChatbot(true)
    try {
      const { activateChatbot } = await import("@/lib/chatbot/api")
      debug("chatbot → activateChatbot()", {
        nickname: chatbotDialog.site.nickname,
        file: { name: selectedPdf.name, size: selectedPdf.size },
      })
      await activateChatbot(chatbotDialog.site.nickname, selectedPdf)
      chatbotDialog.site.chatbotActive = true
      setChatbotSuccess("✅ El PDF se subió y el chatbot se actualizó correctamente.")
    } catch (err: any) {
      debug("chatbot activate error", err)
      setChatbotError(err?.message || "Ocurrió un problema al procesar el PDF.")
    } finally {
      setIsProcessingChatbot(false)
      setProcessingLabel("")
    }
  }

  const handleDeactivateAndPurge = async () => {
    if (!chatbotDialog.site?.nickname) {
      setChatbotError("No se encontró el nickname del sitio.")
      return
    }

    setChatbotError(null)
    setChatbotSuccess(null)
    setProcessingLabel("Eliminando información del chatbot…")
    setIsProcessingChatbot(true)
    try {
      const { deactivateChatbot } = await import("@/lib/chatbot/api")
      debug("chatbot → deactivateChatbot()", { nickname: chatbotDialog.site.nickname })
      await deactivateChatbot(chatbotDialog.site.nickname)
      chatbotDialog.site.chatbotActive = false
      setChatbotSuccess("✅ Se eliminó toda la información del chatbot correctamente.")
    } catch (err: any) {
      debug("chatbot deactivate error", err)
      setChatbotError(err?.message || "No se pudo eliminar la información del chatbot.")
    } finally {
      setIsProcessingChatbot(false)
      setProcessingLabel("")
    }
  }

  const handleDeleteSite = async (site: any) => {
    try {
      console.debug("[Dashboard] deleting site", { siteId: site.id })
      await remove(site.id)
      setDeleteDialog({ isOpen: false, site: null })
    } catch (e) {
      console.warn("[Dashboard] delete site error", e)
      setError("No se pudo eliminar la página")
    }
  }

  const handleSignOut = () => {
    console.debug("[Dashboard] signOut()")
    signOut()
    router.push("/")
  }

  const handleDropdownClick = (action: string, siteId?: string) => {
    console.debug("[Dashboard] dropdown", { action, siteId })
  }

  // Spinner mientras carga suscripción
  if (subLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
              <Image
                src="/favicon.ico"
                alt="Cortely"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
                priority
              />
            </div>
            <span className="font-bold text-xl hidden sm:inline">Cortely</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            {/* <Button
              variant="outline"
              size="icon"
              title="Refrescar suscripción"
              onClick={() => {
                console.log("[UI] manual refresh → loadSubscription()")
                if (!user) return
                Promise.resolve(loadSubscription(user.uid)).catch((e) =>
                console.warn("[UI] manual refresh error", e)
                )
              }}
            >
              
          
              <RefreshCw className="w-4 h-4" />
            </Button> */}

            {/* 🐞 Toggle Debug */}
            {/* <Button
              variant={showDebug ? "default" : "outline"}
              size="icon"
              title="Toggle debug (D)"
              onClick={() => setShowDebug((s) => !s)}
            >
              <Bug className="w-4 h-4" />
            </Button> */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Foto de perfil"}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                  <span className="hidden sm:inline max-w-24 truncate">{user?.displayName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-3 py-2 flex items-center gap-3">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Foto de perfil"}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{user?.displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                </div>
                {/* <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/app/billing" onClick={() => handleDropdownClick("billing")}>
                    <Settings className="w-4 h-4 mr-2" />
                    Facturación
                  </Link>
                </DropdownMenuItem> */}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    handleDropdownClick("signout")
                    handleSignOut()
                  }}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Debug panel */}
      {showDebug && (
        <div className="container mx-auto px-4 mt-4">
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bug className="w-4 h-4" /> Debug
              </CardTitle>
              <CardDescription>Estado actual del gating y datos recibidos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-md border p-3">
                  <div className="font-medium mb-1">Flags</div>
                  <pre className="text-xs whitespace-pre-wrap">
                    {JSON.stringify(
                      {
                        subValid,
                        isInTrial,
                        canCreateSite,
                        reachedPagesLimit,
                        sitesCount: sites?.length ?? 0,
                        daysLeft: subscription ? daysLeft(subscription) : null,
                        subLoading,
                        subError,
                      },
                      null,
                      2
                    )}
                  </pre>
                </div>
                <div className="rounded-md border p-3">
                  <div className="font-medium mb-1">Subscription</div>
                  <pre className="text-xs whitespace-pre-wrap">
                    {JSON.stringify(subscription, null, 2)}
                  </pre>
                </div>
              </div>
              {pagesError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Error páginas: {String(pagesError)}</AlertDescription>
                </Alert>
              )}
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Trial Banner */}
      {isInTrial && (
        <div className="container mx-auto px-4 py-4">
          <TrialBanner />
        </div>
      )}

      {/* Aviso de expiración */}
      {subscription && isSubscriptionValid(subscription) && daysLeft(subscription) <= 7 && (
        <div className="container mx-auto px-4 py-3">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Tu suscripción vence en{" "}
              <strong>
                {daysLeft(subscription)} {daysLeft(subscription) === 1 ? "día" : "días"}
              </strong>
              . Si deseas renovarla, contáctanos por WhatsApp.
            </AlertDescription>
          </Alert>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <ProfessionalPhotoReminder />

        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Mis Sitios Web</h1>
            <p className="text-muted-foreground">Gestiona y edita tus páginas web</p>
          </div>

          {/* Gating dentro del handler */}
          <Button onClick={handleCreateSite} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Crear Nueva Página</span>
            <span className="sm:hidden">Crear Página</span>
          </Button>
        </div>

        {/* Límite de 1 página */}
        {reachedPagesLimit && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Tu plan permite crear <strong>1 página</strong> Si necesitas más, escríbenos y ampliamos tu plan.
            </AlertDescription>
          </Alert>
        )}

        {/* Trial Limit Warning */}
        {!canCreateSite && isInTrial && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{getTrialLimitMessage("create")}</AlertDescription>
          </Alert>
        )}

        {/* Sites Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-16 sm:py-24">
            <div
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full animate-spin border-2 border-muted-foreground/30 border-t-primary"
              aria-label="Cargando páginas"
              role="status"
            />
            <span className="sr-only">Cargando páginas…</span>
          </div>
        ) : sites.length === 0 ? (
          <Card
            key={site.id}
            className="group hover:shadow-lg transition-shadow overflow-hidden"
          >
            <CardContent>
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">¡Crea tu primera página web!</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Comienza a construir tu presencia online con nuestro editor visual fácil de usar.
              </p>
              <Button onClick={handleCreateSite}>
                <Plus className="w-4 h-4 mr-2" />
                Crear Mi Primera Página
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sites.map((site) => {
              const siteAnalytics = site.meta || { views: 0, contactClicks: 0 }

              return (
                <Card key={site.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg truncate">{site.data.name}</CardTitle>
                        <CardDescription className="truncate break-words">
                          cortely.com/{site.nickname}
                        </CardDescription>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant={site.status === "published" ? "default" : site.status === "paused" ? "secondary" : "outline"}
                          className="max-w-full"
                        >
                          {site.status === "published" ? "Publicado" : site.status === "paused" ? "En pausa" : "Borrador"}
                        </Badge>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/app/sites/${site.id}/editor`}
                                onClick={() => handleDropdownClick("edit", site.id)}
                              >
                                <Edit3 className="w-4 h-4 mr-2" />
                                Editar
                              </Link>
                            </DropdownMenuItem>
                            {site.status === "published" && (
                              <DropdownMenuItem asChild>
                                <Link
                                  href={`/${site.nickname}`}
                                  target="_blank"
                                  onClick={() => handleDropdownClick("view", site.id)}
                                >
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  Ver sitio
                                </Link>
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem asChild>
                              <Link
                                href={`/app/sites/${site.id}`}
                                onClick={() => handleDropdownClick("analytics", site.id)}
                              >
                                <BarChart3 className="w-4 h-4 mr-2" />
                                Analytics
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => {
                                handleDropdownClick("chatbot-config", site.id)
                                openChatbotDialog(site)
                              }}
                            >
                              <Settings className="w-4 h-4 mr-2" />
                              Configurar chatbot
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                handleDropdownClick("delete", site.id)
                                setDeleteDialog({ isOpen: true, site: site })
                              }}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{site.data.description}</p>

                    {/* Mini Analytics */}
                    <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-muted/30 rounded-lg">
                      <div className="text-center">
                        <div className="text-lg font-semibold">{siteAnalytics.views}</div>
                        <div className="text-xs text-muted-foreground">Visitas</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-semibold">{siteAnalytics.contactClicks}</div>
                        <div className="text-xs text-muted-foreground">Clics de Contacto</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Button asChild size="sm" className="flex-1">
                        <Link href={`/app/sites/${site.id}/editor`}>
                          <Edit3 className="w-4 h-4 mr-2" />
                          Editar
                        </Link>
                      </Button>

                      {site.status === "published" ? (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/${site.nickname}`} target="_blank">
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                      ) : (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/app/sites/${site.id}/editor`}>
                            <Eye className="w-4 h-4" />
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* CTA A Medida */}
        <Card className="mt-12 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
          <CardContent className="text-center py-8">
            <h3 className="text-xl font-semibold mb-2">¿Necesitas algo más personalizado?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nuestro equipo puede crear soluciones a medida con funcionalidades especiales, integraciones y diseños
              únicos para tu negocio.
            </p>
            <Button
              onClick={() => {
                const message =
                  "¡Hola! Me interesa el plan *A Medida*. ¿Podrían contarme más sobre las opciones disponibles?"
                const whatsappUrl = `https://wa.me/+59175074999?text=${encodeURIComponent(message)}`
                window.open(whatsappUrl, "_blank")
              }}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Consultar Plan A Medida
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Chatbot Config Dialog */}
      <Dialog open={chatbotDialog.isOpen} onOpenChange={(open) => (open ? null : closeChatbotDialog())}>
        <DialogContent>
          <DialogHeader>
            {isProcessingChatbot && (
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted/40 text-sm" aria-busy="true">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{processingLabel || "Procesando…"}</span>
              </div>
            )}

            {chatbotError && (
              <Alert variant="destructive" className="mt-3">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{chatbotError}</AlertDescription>
              </Alert>
            )}

            {chatbotSuccess && (
              <Alert className="mt-3">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>{chatbotSuccess}</AlertDescription>
              </Alert>
            )}

            <DialogTitle>Configurar chatbot</DialogTitle>
            <DialogDescription>
              {chatbotDialog.site?.chatbotActive
                ? "Tu chatbot está activo. Puedes agregar más información subiendo un nuevo PDF o eliminar todo el contenido actual del chatbot."
                : "Sube un PDF con la información que quieres que el chatbot use para responder. Puedes actualizarla cuando quieras subiendo un nuevo documento."}
            </DialogDescription>
          </DialogHeader>

          {/* Cuerpo */}
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 rounded-md border">
              <FileText className="w-5 h-5 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium">Fuente del conocimiento</p>
                <p className="text-xs text-muted-foreground">
                  Solo se permite <strong>un archivo PDF</strong> por subida. Mantén el contenido claro y actualizado.
                </p>
              </div>
            </div>

            {/* Input de archivo */}
            <div className="grid gap-2">
              <label className="text-sm font-medium">Archivo PDF</label>
              <Input type="file" accept="application/pdf" onChange={onPdfSelect} disabled={isProcessingChatbot} />
              {selectedPdf && (
                <p className="text-xs text-muted-foreground">
                  Seleccionado: <strong>{selectedPdf.name}</strong>
                </p>
              )}
            </div>

            {/* Nota contextual */}
            {chatbotDialog.site?.chatbotActive ? (
              <p className="text-xs text-muted-foreground">
                Actualmente <strong>activo</strong>. Subir un PDF agregará más contenido al conocimiento del chatbot. También
                puedes eliminar todo el contenido si deseas reiniciarlo.
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                El chatbot está <strong>inactivo</strong>. Subir un PDF preparará su conocimiento para activarlo.
              </p>
            )}
          </div>

          <DialogFooter className="flex items-center justify-between gap-2">
            <Button variant="outline" onClick={closeChatbotDialog} disabled={isProcessingChatbot}>
              Cancelar
            </Button>

            <div className="flex gap-2">
              {chatbotDialog.site?.chatbotActive ? (
                <>
                  <Button onClick={handleActivateOrAppend} disabled={isProcessingChatbot || !selectedPdf}>
                    {isProcessingChatbot ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Procesando…
                      </span>
                    ) : (
                      <>
                        <UploadCloud className="w-4 h-4 mr-2" />
                        Agregar PDF
                      </>
                    )}
                  </Button>
                  <Button variant="destructive" onClick={handleDeactivateAndPurge} disabled={isProcessingChatbot}>
                    {isProcessingChatbot ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Procesando…
                      </span>
                    ) : (
                      "Eliminar toda la info"
                    )}
                  </Button>
                </>
              ) : (
                <Button onClick={handleActivateOrAppend} disabled={isProcessingChatbot || !selectedPdf}>
                  {isProcessingChatbot ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Procesando…
                    </span>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4 mr-2" />
                      Subir PDF y continuar
                    </>
                  )}
                </Button>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.isOpen}
        onOpenChange={(open) => {
          if (!open) setDeleteDialog((prev) => ({ isOpen: false, site: null }))
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar sitio web?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente "{deleteDialog.site?.data?.name}" y todos
              sus datos.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialog({ isOpen: false, site: null })
              }}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              disabled={!deleteDialog.site}
              onClick={() => {
                deleteDialog.site && handleDeleteSite(deleteDialog.site)
              }}
            >
              Eliminar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 🚀 Modal de Paywall */}
      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        phoneE164="+59175074999"
        infoText={paywallInfo ?? undefined}
      />
    </div>
  )
}
