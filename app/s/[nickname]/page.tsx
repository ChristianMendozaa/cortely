"use client"

import { useEffect, useState, useCallback } from "react"
import { useParams } from "next/navigation"

// Blueprints (vista pública: isEditing = false)
import { MeiHoffV1Template } from "@/components/blueprints/mei-hoff-v1"
import { LawyerV1Template } from "@/components/blueprints/lawyer-v1"
import { LawFirmV1Template } from "@/components/blueprints/law-firm-v1"
import ContentCreatorTemplate from "@/components/blueprints/content-creator-v1"

// API real (vía rewrites /api → backend)
import { fetchPublishedByNickname } from "@/lib/pages-api"
import { pagePublishedToSite, type Site } from "@/lib/site-adapter"

// --- helper para eventos públicos ---
async function recordEvent(type: "view" | "whatsapp_click", payload?: Record<string, any>, nickname?: string) {
  try {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // endpoint público del backend acepta pageId O nickname; aquí mandamos nickname
      body: JSON.stringify({
        type,
        nickname,
        payload: payload ?? {},
      }),
    })
  } catch {
    // silencioso: no bloquea el render
  }
}

export default function PublicSitePage() {
  const params = useParams()
  const nickname = params.nickname as string

  const [site, setSite] = useState<Site | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Carga contenido publicado por nickname
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setIsLoading(true)
      try {
        const resp = await fetchPublishedByNickname(nickname)
        if (cancelled) return
        const s = pagePublishedToSite(resp)
        setSite(s)

        // registra view (público)
        recordEvent("view", { userAgent: navigator.userAgent }, nickname)
      } catch (e) {
        // 404 o error: no mostrar sitio
        setSite(null)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [nickname])

  // (Opcional) tracking WhatsApp: delega clicks a enlaces wa.me / whatsapp
  const onClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const path = e.composedPath?.() as HTMLElement[] | undefined
      const el = path?.find(
        (n: any) =>
          n?.tagName === "A" &&
          typeof n?.href === "string" &&
          /(wa\.me|api\.whatsapp\.com)/i.test(n.href)
      ) as HTMLAnchorElement | undefined
      if (el) {
        recordEvent("whatsapp_click", { href: el.href }, nickname)
      }
    },
    [nickname]
  )

  const renderTemplate = () => {
    if (!site) return null
    switch (site.template) {
      // case "mei-hoff-v1":
      //   return <MeiHoffV1Template site={site} isEditing={false} onUpdate={() => {}} />
      case "lawyer-v1":
        return <LawyerV1Template site={site} isEditing={false} onUpdate={() => {}} />
      case "law-firm-v1":
        return <LawFirmV1Template site={site} isEditing={false} onUpdate={() => {}} />
      // case "content-creator-v1":
      //   return <ContentCreatorTemplate site={site} isEditing={false} onUpdate={() => {}} />
      // default:
      //   return <MeiHoffV1Template site={site} isEditing={false} onUpdate={() => {}} />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    )
  }

  // Si no hay sitio, puede ser 404 o no publicado/pausado (el backend público devuelve 404)
  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.306a7.962 7.962 0 00-6 0m6 0V5a2 2 0 00-2-2H9a2 2 0 00-2 2v1.306m6 0V7a2 2 0 012 2v11a2 2 0 01-2 2H9a2 2 0 01-2-2V9a2 2 0 012-2h6a2 2 0 012 2v1.306z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Sitio no encontrado</h1>
          <p className="text-gray-600 mb-6">
            La página que buscas no existe o no está publicada actualmente.
          </p>
          <a href="/" className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Ir al inicio
          </a>
        </div>
      </div>
    )
  }

  // Nota: el endpoint público solo devuelve "published", por lo que no gestionamos "paused" aquí.

  return <div onClickCapture={onClickCapture}>{renderTemplate()}</div>
}
