"use client"

import { useState, useEffect } from "react"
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
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useSubscriptionStore } from "@/lib/subscription-store"
import { ThemeToggle } from "@/components/theme-toggle"
import { TrialBanner } from "@/components/trial-banner"
import { useTrialLimits } from "@/lib/utils/trial-limits"
import { usePagesDashboard } from "@/hooks/use-pages-dashboard"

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
            onClick={() => {
              // Puedes llevar al usuario a una guía de ejemplo si tienes una
              // router.push('/guia-foto')  // opcional
            }}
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
  const { subscription, loadSubscription } = useSubscriptionStore()
  const { isInTrial, canCreateSite, getTrialLimitMessage } = useTrialLimits()

  const { pages: sites, loading, error: pagesError, remove } = usePagesDashboard()

  const [isLoading, setIsLoading] = useState(true)
  const [deleteDialog, setDeleteDialog] = useState<{ isOpen: boolean; site: any | null }>({
    isOpen: false,
    site: null,
  })

  const [error, setError] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  console.log("[v0] Dashboard component mounted, user:", user?.displayName)

  useEffect(() => {
    if (user) {
      loadSubscription(user.uid)
      setIsLoading(false)
    }
  }, [user, loadSubscription])

  const handleDeleteSite = async (site: any) => {
    try {
      setIsDeleting(true)
      await remove(site.id) // ⬅️ usar hook
      setDeleteDialog({ isOpen: false, site: null })
    } catch (e) {
      setError("No se pudo eliminar la página")
    } finally {
      setIsDeleting(false)
    }
  }

  const handleCreateSite = () => {
    if (!canCreateSite) {
      setError(getTrialLimitMessage("create"))
      return
    }
    router.push("/onboarding")
  }

  const handleSignOut = () => {
    signOut()
    router.push("/")
  }
  const handleDropdownClick = (action: string, siteId?: string) => {
    console.log("[v0] Dropdown action:", action, "for site:", siteId)
  }

  if (isLoading) {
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
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl hidden sm:inline">PáginasFácil</span>
            <span className="font-bold text-lg sm:hidden">PF</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={() => console.log("[v0] Profile dropdown clicked")}
                >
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
                <DropdownMenuSeparator />
                {/* <DropdownMenuItem asChild>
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

      {/* Trial Banner */}
      {isInTrial && (
        <div className="container mx-auto px-4 py-4">
          <TrialBanner />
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

          <Button onClick={handleCreateSite} disabled={!canCreateSite} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Crear Nueva Página</span>
            <span className="sm:hidden">Crear Página</span>
          </Button>
        </div>

        {/* Trial Limit Warning */}
        {!canCreateSite && isInTrial && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{getTrialLimitMessage("create")}</AlertDescription>
          </Alert>
        )}

        {/* Sites Grid */}
        {loading ? (
          // 🔄 Loader de páginas (mobile-first)
          <div className="flex items-center justify-center py-16 sm:py-24">
            <div
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full animate-spin border-2 border-muted-foreground/30 border-t-primary"
              aria-label="Cargando páginas"
              role="status"
            />
            <span className="sr-only">Cargando páginas…</span>
          </div>
        ) : sites.length === 0 ? (
          <Card className="text-center py-12">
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
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg truncate">{site.data.name}</CardTitle>
                        <CardDescription className="truncate">https://createndencia.app/{site.nickname}</CardDescription>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge
                          variant={
                            site.status === "published" ? "default" : site.status === "paused" ? "secondary" : "outline"
                          }
                        >
                          {site.status === "published"
                            ? "Publicado"
                            : site.status === "paused"
                              ? "En pausa"
                              : "Borrador"}
                        </Badge>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => console.log("[v0] Site options dropdown clicked for:", site.id)}
                            >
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
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              disabled={isDeleting && deleteDialog.site?.id === site.id}
                              onClick={() => {
                                console.log("[v0] Delete clicked for site:", site.id)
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
                console.log("[v0] Custom plan WhatsApp clicked")
                const message =
                  "¡Hola! Me interesa el plan *A Medida*. ¿Podrían contarme más sobre las opciones disponibles?"
                const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                window.open(whatsappUrl, "_blank")
              }}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Consultar Plan A Medida
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.isOpen}
        onOpenChange={(open) => {
          if (isDeleting) return; // no cerrar mientras borra
          console.log("[v0] Delete dialog state changed:", open)
          setDeleteDialog(prev => ({ isOpen: open, site: open ? prev.site : null }))
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>¿Eliminar sitio web?</DialogTitle>
            <DialogDescription>
              Esta acción no se puede deshacer. Se eliminará permanentemente "{deleteDialog.site?.data.name}" y todos
              sus datos.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              disabled={isDeleting}
              onClick={() => {
                console.log("[v0] Delete dialog cancelled")
                setDeleteDialog({ isOpen: false, site: null })
              }}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              disabled={!deleteDialog.site || isDeleting}
              onClick={() => {
                console.log("[v0] Delete confirmed for site:", deleteDialog.site?.id)
                deleteDialog.site && handleDeleteSite(deleteDialog.site)
              }}
            >
              {isDeleting ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full animate-spin border-2 border-muted-foreground/30 border-t-current"
                    aria-hidden
                  />
                  Eliminando…
                </span>
              ) : (
                "Eliminar"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
