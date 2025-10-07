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

import { ChatbotWidget } from "@/components/chatbot/ChatbotWidget";

// ---------- PROTECCIÓN DE RUTAS DEL SISTEMA ----------
const RESERVED = new Set([
  // carpetas/paths internas
  "app", "auth", "pricing", "onboarding", "billing", "app", "sites",
  // APIs y next internals
  "api", "_next",
  // archivos raíz comunes
  "favicon.ico", "robots.txt", "sitemap.xml", "manifest.json",
  // estáticos/prefs
  "static", "assets", "images",
  // por si venías de /s/:nick
  "s"
])

// nickname válido: letras/números/guiones, 1-30, sin guion al inicio/fin
const NICK_RE = /^[a-z0-9](?:[a-z0-9-]{0,28}[a-z0-9])?$/i
function isReservedOrInvalid(nick: string) {
  if (!nick) return true
  if (RESERVED.has(nick)) return true
  if (!NICK_RE.test(nick)) return true
  // bloquea prefijos delicados
  if (nick.startsWith("api") || nick.startsWith("_next")) return true
  return false
}

// --- helper para eventos públicos ---
async function recordEvent(
  type: "view" | "contact_click" | "form_submit",
  payload?: Record<string, any>,
  nickname?: string
) {
  try {
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, nickname, payload: payload ?? {} }),
    })
  } catch { }
}

export default function PublicSitePage() {
  const params = useParams()
  const nickname = params.nickname as string

  const [site, setSite] = useState<Site | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Carga contenido publicado por nickname
  useEffect(() => {
    let cancelled = false

    // ---------- GUARD: no llames API si el slug es reservado/ inválido ----------
    if (isReservedOrInvalid(nickname)) {
      setSite(null)
      setIsLoading(false)
      return
    }

    ; (async () => {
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

    return () => { cancelled = true }
  }, [nickname])

  const trackContact = useCallback(
    (payload: Record<string, any>) => {
      if (!site?.template) return
      recordEvent("contact_click", { ...payload, blueprint: site.template }, nickname)
    },
    [nickname, site?.template]
  )

  const onClickCapture = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const path = (e.composedPath?.() as HTMLElement[]) || []
      const el = path.find(
        (n: any) => n?.tagName === "A" && typeof n?.href === "string"
      ) as HTMLAnchorElement | undefined

      if (!el || (el.dataset && el.dataset.contactExplicit === "1")) return

      const href = el.href
      let method: "whatsapp" | "email" | "tel" | "link" = "link"
      if (/^(mailto:)/i.test(href)) method = "email"
      else if (/^(tel:)/i.test(href)) method = "tel"
      else if (/(wa\.me|api\.whatsapp\.com)/i.test(href)) method = "whatsapp"

      if (site?.template) {
        recordEvent("contact_click", { href, method, source: "capture", blueprint: site.template }, nickname)
      }
    },
    [nickname, site?.template]
  )

  const renderTemplate = () => {
    if (!site) return null
    switch (site.template) {
      // case "mei-hoff-v1":
      //   return <MeiHoffV1Template site={site} isEditing={false} onUpdate={() => {}} />
      case "lawyer-v1":
        return <LawyerV1Template site={site} isEditing={false} onUpdate={() => { }} onContactEvent={trackContact} />
      case "law-firm-v1":
        return <LawFirmV1Template site={site} isEditing={false} onUpdate={() => { }} onContactEvent={trackContact} />
      // case "content-creator-v1":
      //   return <ContentCreatorTemplate site={site} isEditing={false} onUpdate={() => {}} />
      default:
        return null
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900" />
      </div>
    )
  }

  // 404 / no publicado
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

  return (
    <div onClickCapture={onClickCapture}>
      {renderTemplate()}

      {/* Chatbot solo si está activo */}
      {site?.chatbotActive && <ChatbotWidget nickname={nickname} />}
    </div>
  );
}
