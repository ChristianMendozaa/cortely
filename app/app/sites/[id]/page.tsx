"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Edit3, Globe, Users, MessageCircle, ExternalLink, BarChart3, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { AuthGuard } from "@/components/auth-guard"
import { useAuthStore } from "@/lib/auth-store"
import { useSitesStore } from "@/lib/sites-store"
import { db } from "@/lib/simulate-db"
import type { Site, Event } from "@/lib/simulate-db"

export default function SiteOverviewPage() {
  return (
    <AuthGuard>
      <SiteOverviewContent />
    </AuthGuard>
  )
}

function SiteOverviewContent() {
  const params = useParams()
  const siteId = params.id as string

  const { user } = useAuthStore()
  const { sites } = useSitesStore()

  const [site, setSite] = useState<Site | null>(null)
  const [events, setEvents] = useState<Event[]>([])
  const [analytics, setAnalytics] = useState({
    totalViews: 0,
    whatsappClicks: 0,
    viewsThisWeek: 0,
    clicksThisWeek: 0,
  })

  useEffect(() => {
    if (!user) return

    const foundSite = sites.find((s) => s.id === siteId) || db.getSiteById(siteId)
    if (!foundSite || foundSite.ownerId !== user.id) {
      return
    }

    setSite(foundSite)

    // Cargar eventos y analytics
    const siteEvents = db.getEventsBySite(siteId, 50)
    setEvents(siteEvents)

    // Calcular analytics
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    const totalViews = siteEvents.filter((e) => e.type === "view").length
    const whatsappClicks = siteEvents.filter((e) => e.type === "whatsapp_click").length
    const viewsThisWeek = siteEvents.filter((e) => e.type === "view" && e.timestamp >= weekAgo).length
    const clicksThisWeek = siteEvents.filter((e) => e.type === "whatsapp_click" && e.timestamp >= weekAgo).length

    setAnalytics({
      totalViews,
      whatsappClicks,
      viewsThisWeek,
      clicksThisWeek,
    })
  }, [siteId, sites, user])

  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  const conversionRate = analytics.totalViews > 0 ? (analytics.whatsappClicks / analytics.totalViews) * 100 : 0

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
              <h1 className="font-semibold truncate">{site.data.name}</h1>
              <p className="text-sm text-muted-foreground truncate">midominio.com/{site.nickname}</p>
            </div>

            <Badge variant={site.status === "published" ? "default" : "secondary"} className="flex-shrink-0">
              {site.status === "published" ? "Publicado" : "Borrador"}
            </Badge>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <Button asChild variant="outline" size="sm">
              <Link href={`/app/sites/${site.id}/editor`}>
                <Edit3 className="w-4 h-4" />
                <span className="hidden sm:inline ml-2">Editar</span>
              </Link>
            </Button>

            {site.status === "published" && (
              <Button asChild size="sm">
                <Link href={`/s/${site.nickname}`} target="_blank">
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
              <div className="text-2xl font-bold">{analytics.whatsappClicks}</div>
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
                {site.status === "published" ? "Online" : site.status === "paused" ? "Pausado" : "Borrador"}
              </div>
              <p className="text-xs text-muted-foreground">
                {site.status === "published"
                  ? "Visible para todos"
                  : site.status === "paused"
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
                    <p className="text-sm">{site.data.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">URL</label>
                    <p className="text-sm">midominio.com/{site.nickname}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Plantilla</label>
                    <p className="text-sm">{site.template}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Creado</label>
                    <p className="text-sm">{site.createdAt.toLocaleDateString()}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground">Descripción</label>
                  <p className="text-sm">{site.data.description}</p>
                </div>

                {site.data.whatsapp && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">WhatsApp</label>
                    <p className="text-sm">{site.data.whatsapp}</p>
                  </div>
                )}

                {(site.data.social?.instagram || site.data.social?.facebook || site.data.social?.twitter) && (
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Redes Sociales</label>
                    <div className="flex gap-4 text-sm">
                      {site.data.social?.instagram && <span>Instagram: {site.data.social.instagram}</span>}
                      {site.data.social?.facebook && <span>Facebook: {site.data.social.facebook}</span>}
                      {site.data.social?.twitter && <span>Twitter: {site.data.social.twitter}</span>}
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
                  <p className="text-sm text-muted-foreground text-center py-4">No hay actividad registrada aún</p>
                ) : (
                  <div className="space-y-3">
                    {events.slice(0, 10).map((event) => (
                      <div key={event.id} className="flex items-center gap-3 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                        <div className="flex-1">
                          <span>
                            {event.type === "view"
                              ? "Nueva visita"
                              : event.type === "whatsapp_click"
                                ? "Clic en WhatsApp"
                                : event.type === "published"
                                  ? "Sitio publicado"
                                  : "Actividad"}
                          </span>
                        </div>
                        <div className="text-muted-foreground">
                          {event.timestamp.toLocaleDateString()} {event.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                    ))}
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
                  <Link href={`/app/sites/${site.id}/editor`}>
                    <Edit3 className="w-4 h-4 mr-2" />
                    Editar Contenido
                  </Link>
                </Button>

                {site.status === "published" && (
                  <Button asChild variant="outline" className="w-full justify-start bg-transparent">
                    <Link href={`/s/${site.nickname}`} target="_blank">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Sitio Público
                    </Link>
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    const message = `¡Hola! Necesito ayuda con mi sitio "${site.data.name}" (${site.nickname}). Mi email es ${user?.email}`
                    const whatsappUrl = `https://wa.me/+1234567890?text=${encodeURIComponent(message)}`
                    window.open(whatsappUrl, "_blank")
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
                {analytics.totalViews === 0 && (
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

                {analytics.whatsappClicks > 5 && (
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
