"use client"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Edit3, Globe, Users, MessageCircle, ExternalLink, BarChart3, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { fetchDraftByPageId } from "@/lib/pages-api"

// -------- Eventos (usa tus rewrites /api/events/:path*) ----------
type PageEventType = "view" | "contact_click" | "published"
type PageEvent = {
  id: string
  pageId: string
  type: PageEventType
  timestamp: string // ISO
}

function fromBackendIso(s?: string | null): Date | null {
  if (!s) return null
  // "2025-10-03T23:55:47.859000Z" -> "2025-10-03T23:55:47.859Z"
  const fixed = s.replace(/\.(\d{3})\d+Z$/, ".$1Z")
  const d = new Date(fixed)
  return Number.isNaN(d.getTime()) ? null : d
}

async function fetchEventsByPageId(pageId: string, limit = 50): Promise<PageEvent[]> {
  const res = await fetch(`/api/events/pages/${encodeURIComponent(pageId)}?limit=${limit}`, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}
// ----------------------------------------------------------------

export default function SiteOverviewPage() {
  return (
    <AuthGuard>
      <SiteOverviewContent />
    </AuthGuard>
  )
}

function SiteOverviewContent() {
  const params = useParams()
  const pageId = params.id as string

  const { user } = useAuthStore()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [page, setPage] = useState<Awaited<ReturnType<typeof fetchDraftByPageId>> | null>(null)
  const [events, setEvents] = useState<PageEvent[]>([])

  useEffect(() => {
    let alive = true
    if (!pageId) return

      ; (async () => {
        setLoading(true)
        setError(null)
        try {
          // Draft privado (con credenciales)
          const p = await fetchDraftByPageId(pageId)

          // Asegura ownership
          if (user?.uid && p.uid && p.uid !== user.uid) {
            throw new Error("No tienes acceso a esta página")
          }

          // Eventos (visitas, clics, etc.)
          const ev = await fetchEventsByPageId(pageId, 50)

          if (!alive) return
          setPage(p)
          setEvents(ev)
        } catch (err: any) {
          if (!alive) return
          setError(err?.message || "Error al cargar datos")
        } finally {
          if (alive) setLoading(false)
        }
      })()

    return () => {
      alive = false
    }
  }, [pageId, user?.uid])

  // ------- Helpers para mostrar nombre/desc/whatsapp desde tu blueprint --------
  const draft = page?.draft || {}
  const published = page?.content || {}

  const pageName =
    (page as any)?.blueprintMeta?.summary?.name ??
    (draft as any)?.summary?.name ??
    (draft as any)?.content?.hero?.title ??
    (published as any)?.summary?.name ??
    (published as any)?.content?.hero?.title ??
    "(Sin nombre)"

  const pageDesc =
    (page as any)?.blueprintMeta?.summary?.description ??
    (draft as any)?.summary?.description ??
    (draft as any)?.content?.hero?.subtitle ??
    (published as any)?.summary?.description ??
    (published as any)?.content?.hero?.subtitle ??
    ""

  const nickname = page?.nickname ?? ""
  const status = page?.status ?? "draft"
  const templateId = page?.templateId ?? ""
  const createdAt = page?.updatedAt ? new Date(page.updatedAt) : null

  const whatsapp =
    (draft as any)?.content?.contact?.whatsapp ??
    (published as any)?.content?.contact?.whatsapp ??
    undefined

  const social =
    (draft as any)?.content?.social ??
    (published as any)?.content?.social ??
    {}

  // ---------- Analytics ----------
  const analytics = useMemo(() => {
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    const asDate = (e: PageEvent) => fromBackendIso(e.timestamp)

    const totalViews = events.filter((e) => e.type === "view").length
    const contactClicks = events.filter((e) => e.type === "contact_click").length
    const viewsThisWeek = events.filter((e) => {
      const d = asDate(e)
      return e.type === "view" && d && d >= weekAgo
    }).length
    const clicksThisWeek = events.filter((e) => {
      const d = asDate(e)
      return e.type === "contact_click" && d && d >= weekAgo
    }).length

    return { totalViews, contactClicks, viewsThisWeek, clicksThisWeek }
  }, [events])

  const conversionRate =
    analytics.totalViews > 0 ? (analytics.contactClicks / analytics.totalViews) * 100 : 0

  // ------------------- UI states -------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    )
  }

  if (error || !page) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md text-center space-y-4">
          <p className="text-sm text-muted-foreground">{error ?? "No se encontró la página"}</p>
          <Button asChild variant="outline">
            <Link href="/app">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al dashboard
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  // ------------------- Render -------------------
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <Link
              href="/app"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden md:inline">Volver al dashboard</span>
            </Link>

            <Separator orientation="vertical" className="h-6 hidden sm:block" />

            <div className="min-w-0 flex-1">
              <h1 className="font-semibold truncate">{pageName}</h1>
              <p className="text-sm text-muted-foreground truncate">https://pages-ruby-pi.vercel.app/{nickname}</p>
            </div>

            <Badge variant={status === "published" ? "default" : "secondary"} className="flex-shrink-0">
              {status === "published" ? "Publicado" : status === "paused" ? "Pausado" : "Borrador"}
            </Badge>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <Button asChild variant="outline" size="sm">
              <Link href={`/app/sites/${page.id}/editor`}>
                <Edit3 className="w-4 h-4" />
                <span className="hidden sm:inline ml-2">Editar</span>
              </Link>
            </Button>

            {status === "published" && (
              <Button asChild size="sm">
                <Link href={`/${nickname}`} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  <span className="hidden sm:inline ml-2">Ver sitio</span>
                </Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Analytics Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Visitas Totales</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.totalViews}</div>
              <p className="text-xs text-muted-foreground">
                +{analytics.viewsThisWeek} esta semana
                {analytics.viewsThisWeek > 0 && <TrendingUp className="h-3 w-3 inline ml-1 text-green-600" />}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clics a WhatsApp</CardTitle>
              <MessageCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analytics.contactClicks}</div>
              <p className="text-xs text-muted-foreground">
                +{analytics.clicksThisWeek} esta semana
                {analytics.clicksThisWeek > 0 && <TrendingUp className="h-3 w-3 inline ml-1 text-green-600" />}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tasa de Conversión</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{conversionRate.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">Visitas que contactan</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Estado</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {status === "published" ? "Online" : status === "paused" ? "Pausado" : "Borrador"}
              </div>
              <p className="text-xs text-muted-foreground">
                {status === "published"
                  ? "Visible para todos"
                  : status === "paused"
                    ? "Temporalmente oculto"
                    : "Solo visible para ti"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Site Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información del Sitio</CardTitle>
                <CardDescription>Detalles básicos de tu página web</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Nombre</label>
                    <p className="text-sm">{pageName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">URL</label>
                    <p className="text-sm">https://pages-ruby-pi.vercel.app/{nickname}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Plantilla</label>
                    <p className="text-sm">{templateId}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Actualizado</label>
                    <p className="text-sm">{createdAt ? createdAt.toLocaleDateString() : "—"}</p>
                  </div>
                </div>

                {pageDesc && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Descripción</label>
                    <p className="text-sm">{pageDesc}</p>
                  </div>
                )}

                {whatsapp && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">WhatsApp</label>
                    <p className="text-sm">{whatsapp}</p>
                  </div>
                )}

                {(social?.instagram || social?.facebook || social?.twitter) && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Redes Sociales</label>
                    <div className="flex gap-4 text-sm">
                      {social?.instagram && <span>Instagram: {social.instagram}</span>}
                      {social?.facebook && <span>Facebook: {social.facebook}</span>}
                      {social?.twitter && <span>Twitter: {social.twitter}</span>}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
                <CardDescription>Últimas visitas y interacciones</CardDescription>
              </CardHeader>
              <CardContent>
                {events.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No hay actividad registrada aún
                  </p>
                ) : (
                  <div className="space-y-3">
                    {events.slice(0, 10).map((event) => {
                      const dt = fromBackendIso(event.timestamp)
                      return (
                        <div key={event.id} className="flex items-center gap-3 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                          <div className="flex-1">
                            <span>
                              {event.type === "view"
                                ? "Nueva visita"
                                : event.type === "contact_click"
                                  ? "Clic en WhatsApp"
                                  : event.type === "published"
                                    ? "Sitio publicado"
                                    : "Actividad"}
                            </span>
                          </div>
                          <div className="text-muted-foreground">
                            {dt ? `${dt.toLocaleDateString()} ${dt.toLocaleTimeString()}` : "—"}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full justify-start">
                  <Link href={`/app/sites/${page.id}/editor`}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Editar Contenido
                  </Link>
                </Button>

                {status === "published" && (
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href={`/${nickname}`} target="_blank" rel="noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Sitio Público
                    </Link>
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    const message = `¡Hola! Necesito ayuda con mi sitio "${pageName}" (${nickname}).`
                    const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                    window.open(whatsappUrl, "_blank", "noopener,noreferrer")
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Soporte
                </Button>
              </CardContent>
            </Card>

            {/* Performance Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Consejos de Rendimiento</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                {analytics.totalViews >= 0 && (
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="font-medium text-blue-900 dark:text-blue-100">Comparte tu sitio</p>
                    <p className="text-blue-700 dark:text-blue-300">
                      Comparte tu URL en redes sociales para obtener tus primeras visitas.
                    </p>
                  </div>
                )}

                {conversionRate < 5 && analytics.totalViews > 10 && (
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <p className="font-medium text-yellow-900 dark:text-yellow-100">Mejora tu llamada a la acción</p>
                    <p className="text-yellow-700 dark:text-yellow-300">
                      Tu tasa de conversión es baja. Considera mejorar los textos de tus botones.
                    </p>
                  </div>
                )}

                {analytics.contactClicks > 5 && (
                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="font-medium text-green-900 dark:text-green-100">¡Excelente engagement!</p>
                    <p className="text-green-700 dark:text-green-300">
                      Tus visitantes están interactuando bien con tu sitio.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
