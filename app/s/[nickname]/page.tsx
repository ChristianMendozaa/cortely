"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { SimpleV1Template } from "@/components/templates/simple-v1"
import MeiHoffTemplate from "@/components/templates/mei-hoff-v1" // Added Mei Hoff template import
import { LawyerV1Template } from "@/components/templates/lawyer-v1" // Importando plantilla de abogado para vista pública
import { LawFirmV1Template } from "@/components/templates/law-firm-v1" // Importando plantilla de firma de abogados para vista pública
import ContentCreatorTemplate from "@/components/templates/content-creator-v1" // Added import for content creator template
import { db } from "@/lib/simulate-db"
import type { Site } from "@/lib/simulate-db"

export default function PublicSitePage() {
  const params = useParams()
  const nickname = params.nickname as string

  const [site, setSite] = useState<Site | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadSite = () => {
      const foundSite = db.getSiteByNickname(nickname)

      if (!foundSite) {
        setSite(null)
        setIsLoading(false)
        return
      }

      // Verificar si el sitio está publicado o pausado
      if (foundSite.status === "draft") {
        setSite(null)
        setIsLoading(false)
        return
      }

      setSite(foundSite)
      setIsLoading(false)

      // Registrar visita
      db.createEvent({
        siteId: foundSite.id,
        type: "view",
        payload: {
          userAgent: navigator.userAgent,
          timestamp: new Date(),
        },
      })
    }

    loadSite()
  }, [nickname])

  const renderTemplate = () => {
    if (!site) return null

    switch (site.template) {
      case "mei-hoff-v1":
        return <MeiHoffTemplate />
      case "lawyer-v1": // Agregando caso para plantilla de abogado en vista pública
        return <LawyerV1Template site={site} />
      case "law-firm-v1": // Agregando caso para plantilla de firma de abogados en vista pública
        return <LawFirmV1Template site={site} />
      case "content-creator-v1": // Added case for content creator template
        return <ContentCreatorTemplate site={site} />
      case "simple-v1":
      default:
        return <SimpleV1Template site={site} />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!site) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.562M15 6.306a7.962 7.962 0 00-6 0m6 0V5a2 2 0 00-2-2H9a2 2 0 00-2 2v1.306m6 0V7a2 2 0 012 2v11a2 2 0 01-2 2H9a2 2 0 01-2-2V9a2 2 0 012-2h6a2 2 0 012 2v1.306z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Sitio no encontrado</h1>
          <p className="text-gray-600 mb-6">
            La página que buscas no existe o está en pausa. Verifica la URL o contacta al propietario del sitio.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    )
  }

  if (site.status === "paused") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Sitio en pausa</h1>
          <p className="text-gray-600 mb-6">
            Este sitio está temporalmente pausado. El propietario puede reactivarlo en cualquier momento.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Crear mi sitio web
          </a>
        </div>
      </div>
    )
  }

  return renderTemplate() // Use template rendering function instead of hardcoded SimpleV1Template
}
