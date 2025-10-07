"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EditModal } from "@/components/ui/edit-modal"
import {
  Instagram,
  Youtube,
  MessageCircle,
  Users,
  Eye,
  Play,
  CheckCircle,
  Mail,
  MapPin,
  ExternalLink,
  Menu,
  X,
} from "lucide-react"
import { ProtectedPage } from "../protected-page"

interface Site {
  id: string
  nickname: string
  data: any
}

interface ContentCreatorTemplateProps {
  site: Site
  isEditing?: boolean
  onUpdate?: (updates: Partial<Site["data"]>) => void
}

const defaultData = {
  // Header
  creatorName: "Alex Rivera",
  tagline: "Creador de Contenido Digital",

  // Hero
  heroTitle: "¡Hola! Soy Alex",
  heroSubtitle:
    "Creador de contenido especializado en lifestyle, tecnología y viajes. Ayudo a marcas a conectar con audiencias auténticas a través de storytelling visual.",
  heroImage: "/content-creator-professional-photo.jpg",
  niche: "Lifestyle & Tech",

  // About
  aboutTitle: "Quién Soy",
  aboutBio:
    "Soy un creador de contenido apasionado por contar historias que inspiren y conecten. Con más de 3 años de experiencia en redes sociales, he trabajado con marcas reconocidas creando contenido auténtico y de calidad.",
  valueProposition:
    "Mi enfoque se basa en la autenticidad y la creatividad, creando contenido que no solo entretiene, sino que también aporta valor real a mi audiencia.",
  milestones: [
    "500K+ seguidores en todas las plataformas",
    "50+ colaboraciones con marcas",
    "10M+ visualizaciones totales",
    "Creador verificado en múltiples plataformas",
  ],

  // Social Channels
  channels: [
    {
      platform: "YouTube",
      handle: "@alexrivera",
      followers: "250K",
      views: "5M",
      url: "https://youtube.com/@alexrivera",
      icon: "youtube",
    },
    {
      platform: "Instagram",
      handle: "@alex.rivera",
      followers: "180K",
      views: "2.5M",
      url: "https://instagram.com/alex.rivera",
      icon: "instagram",
    },
    {
      platform: "TikTok",
      handle: "@alexrivera",
      followers: "120K",
      views: "8M",
      url: "https://tiktok.com/@alexrivera",
      icon: "tiktok",
    },
  ],

  // Featured Content
  featuredContent: [
    {
      type: "youtube",
      title: "Mi Setup de Trabajo 2024",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnail: "/tech-setup-workspace.jpg",
      views: "125K",
    },
    {
      type: "tiktok",
      title: "Day in My Life",
      url: "https://www.tiktok.com/@user/video/1234567890",
      thumbnail: "/lifestyle-daily-routine.jpg",
      views: "890K",
    },
    {
      type: "youtube",
      title: "Viaje a Japón - Vlog",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      thumbnail: "/japan-travel-vlog.png",
      views: "67K",
    },
    {
      type: "tiktok",
      title: "Tech Review Rápido",
      url: "https://www.tiktok.com/@user/video/1234567891",
      thumbnail: "/tech-review-gadgets.jpg",
      views: "234K",
    },
  ],

  // Services/Packages
  services: [
    {
      title: "Paquete Básico",
      price: "500",
      currency: "USD",
      includes: [
        "1 post en Instagram",
        "1 historia destacada",
        "Uso de hashtags personalizados",
        "Reporte de métricas básico",
      ],
    },
    {
      title: "Paquete Premium",
      price: "1200",
      currency: "USD",
      includes: [
        "3 posts en Instagram",
        "1 video de TikTok",
        "5 historias",
        "Reels personalizado",
        "Reporte detallado de métricas",
        "Derechos de uso por 6 meses",
      ],
    },
    {
      title: "Campaña Completa",
      price: "2500",
      currency: "USD",
      includes: [
        "Contenido para todas las plataformas",
        "Video de YouTube dedicado",
        "10 posts en Instagram",
        "5 videos de TikTok",
        "Estrategia de contenido personalizada",
        "Reunión de briefing",
        "Derechos de uso por 1 año",
      ],
    },
  ],

  // Contact
  whatsappNumber: "+59175074999",
  email: "alex@alexrivera.com",
  location: "Los Angeles, CA",
}

function EditableElement({
  children,
  onEdit,
  isEditing,
  type = "text",
  className = "",
}: {
  children: React.ReactNode
  onEdit: () => void
  isEditing?: boolean
  type?: string
  className?: string
}) {
  if (!isEditing) return <div className={className}>{children}</div>

  return (
    <div
      className={`${className} cursor-pointer hover:bg-pink-50 hover:outline hover:outline-2 hover:outline-pink-300 rounded transition-all relative group`}
      onClick={onEdit}
    >
      {children}
      <div className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
        Editar
      </div>
    </div>
  )
}

export default function ContentCreatorTemplate({ site, isEditing = false, onUpdate }: ContentCreatorTemplateProps) {
  const [editModal, setEditModal] = useState<{
    isOpen: boolean
    field: string
    type: "text" | "textarea" | "image" | "list" | "media"
    value: any
  }>({
    isOpen: false,
    field: "",
    type: "text",
    value: "",
  })

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const data = {
    ...defaultData,
    ...site.data,
    // Merge specific fields from site.data if they exist
    creatorName: site.data.creatorName || site.data.name || defaultData.creatorName,
    heroTitle: site.data.heroTitle || site.data.content?.hero?.title || defaultData.heroTitle,
    heroSubtitle: site.data.heroSubtitle || site.data.content?.hero?.subtitle || defaultData.heroSubtitle,
    whatsappNumber:
      site.data.whatsappNumber ||
      site.data.whatsapp ||
      site.data.content?.hero?.ctaWhatsapp ||
      defaultData.whatsappNumber,
  }

  const openEditModal = (field: string, type: "text" | "textarea" | "image" | "list" | "media", value: any) => {
    setEditModal({ isOpen: true, field, type, value })
  }

  const handleSave = (newValue: any) => {
    if (onUpdate) {
      const updates: any = {}

      // Handle direct field updates
      if (editModal.field.includes(".")) {
        // Handle nested fields like content.hero.title
        const fieldParts = editModal.field.split(".")
        let current = updates
        for (let i = 0; i < fieldParts.length - 1; i++) {
          if (!current[fieldParts[i]]) {
            current[fieldParts[i]] = {}
          }
          current = current[fieldParts[i]]
        }
        current[fieldParts[fieldParts.length - 1]] = newValue
      } else {
        // Handle direct field updates
        updates[editModal.field] = newValue
      }

      onUpdate(updates)
    }
    setEditModal({ isOpen: false, field: "", type: "text", value: "" })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${data.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodedMessage}`, "_blank")
  }

  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
    return videoId ? `https://www.youtube.com/embed/${videoId[1]}` : url
  }

  const getTikTokEmbedUrl = (url: string) => {
    return url.replace("/video/", "/embed/v2/")
  }

  return (
     <ProtectedPage>
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header
        className={`${isEditing ? "relative" : "fixed"} w-full top-0 ${isEditing ? "z-10" : "z-50"} bg-white/90 backdrop-blur-md border-b border-purple-100`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <EditableElement
              isEditing={isEditing}
              onEdit={() => openEditModal("creatorName", "text", data.creatorName)}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            >
              {data.creatorName}
            </EditableElement>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
              >
                Sobre Mí
              </button>
              <button
                onClick={() => scrollToSection("content")}
                className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
              >
                Contenido
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
              >
                Servicios
              </button>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex space-x-3">
              <Button
                variant="outline"
                onClick={() => openWhatsApp("¡Quiero colaborar contigo!")}
                className="border-purple-200 text-purple-600 hover:bg-purple-50"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Colaborar
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("social")}
                className="border-pink-200 text-pink-600 hover:bg-pink-50"
              >
                Suscríbete
              </Button>
              <Button
                onClick={() => openWhatsApp("Hola, me interesa contratar tus servicios")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
              >
                Contratar
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-purple-100">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-gray-700 hover:text-purple-600 transition-colors font-medium"
                >
                  Sobre Mí
                </button>
                <button
                  onClick={() => scrollToSection("content")}
                  className="text-left text-gray-700 hover:text-purple-600 transition-colors font-medium"
                >
                  Contenido
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left text-gray-700 hover:text-purple-600 transition-colors font-medium"
                >
                  Servicios
                </button>
                <div className="flex flex-col space-y-2 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => openWhatsApp("¡Quiero colaborar contigo!")}
                    className="border-purple-200 text-purple-600 hover:bg-purple-50 justify-start"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Colaborar
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => scrollToSection("social")}
                    className="border-pink-200 text-pink-600 hover:bg-pink-50 justify-start"
                  >
                    Suscríbete
                  </Button>
                  <Button
                    onClick={() => openWhatsApp("Hola, me interesa contratar tus servicios")}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white justify-start"
                  >
                    Contratar
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${isEditing ? "pt-8" : "pt-24"} pb-16 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <EditableElement isEditing={isEditing} onEdit={() => openEditModal("heroTitle", "text", data.heroTitle)}>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">{data.heroTitle}</h1>
              </EditableElement>

              <EditableElement isEditing={isEditing} onEdit={() => openEditModal("niche", "text", data.niche)}>
                <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-200 text-lg px-4 py-2">
                  {data.niche}
                </Badge>
              </EditableElement>

              <EditableElement
                isEditing={isEditing}
                onEdit={() => openEditModal("heroSubtitle", "textarea", data.heroSubtitle)}
              >
                <p className="text-xl text-gray-600 leading-relaxed">{data.heroSubtitle}</p>
              </EditableElement>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => openWhatsApp("¡Quiero colaborar contigo!")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-8 py-3"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Colaborar
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection("social")}
                  className="border-purple-200 text-purple-600 hover:bg-purple-50 text-lg px-8 py-3"
                >
                  Ver Redes Sociales
                </Button>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <EditableElement isEditing={isEditing} onEdit={() => openEditModal("heroImage", "image", data.heroImage)}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                  <img
                    src={data.heroImage || "/placeholder.svg"}
                    alt={data.creatorName}
                    className="relative w-80 h-80 object-cover rounded-full border-4 border-white shadow-2xl"
                  />
                </div>
              </EditableElement>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <EditableElement
                isEditing={isEditing}
                onEdit={() => openEditModal("aboutTitle", "text", data.aboutTitle)}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{data.aboutTitle}</h2>
              </EditableElement>

              <EditableElement
                isEditing={isEditing}
                onEdit={() => openEditModal("aboutBio", "textarea", data.aboutBio)}
              >
                <p className="text-lg text-gray-600 leading-relaxed">{data.aboutBio}</p>
              </EditableElement>

              <EditableElement
                isEditing={isEditing}
                onEdit={() => openEditModal("valueProposition", "textarea", data.valueProposition)}
              >
                <p className="text-lg text-gray-600 leading-relaxed">{data.valueProposition}</p>
              </EditableElement>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">Logros Destacados</h3>
              <EditableElement
                isEditing={isEditing}
                onEdit={() => openEditModal("milestones", "list", data.milestones)}
              >
                <div className="space-y-4">
                  {data.milestones.map((milestone: string, index: number) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{milestone}</span>
                    </div>
                  ))}
                </div>
              </EditableElement>
            </div>
          </div>
        </div>
      </section>

      {/* Social Channels Section */}
      <section id="social" className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mis Canales</h2>
            <p className="text-xl text-gray-600">Sígueme en mis redes sociales para contenido exclusivo</p>
          </div>

          <EditableElement isEditing={isEditing} onEdit={() => openEditModal("channels", "list", data.channels)}>
            <div className="grid md:grid-cols-3 gap-8">
              {data.channels.map((channel: any, index: number) => (
                <Card key={index} className="hover:shadow-lg transition-shadow border-0 bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      {channel.platform === "YouTube" && <Youtube className="w-12 h-12 text-red-500 mx-auto" />}
                      {channel.platform === "Instagram" && <Instagram className="w-12 h-12 text-pink-500 mx-auto" />}
                      {channel.platform === "TikTok" && <Play className="w-12 h-12 text-black mx-auto" />}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{channel.platform}</h3>
                    <p className="text-gray-600 mb-4">{channel.handle}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="flex items-center justify-center space-x-1">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-500">Seguidores</span>
                        </div>
                        <p className="text-2xl font-bold text-purple-600">{channel.followers}</p>
                      </div>
                      <div>
                        <div className="flex items-center justify-center space-x-1">
                          <Eye className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-500">Vistas</span>
                        </div>
                        <p className="text-2xl font-bold text-pink-600">{channel.views}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => window.open(channel.url, "_blank")}
                      className="w-full border-purple-200 text-purple-600 hover:bg-purple-50"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Seguir
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </EditableElement>
        </div>
      </section>

      {/* Featured Content Section */}
      <section id="content" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contenido Destacado</h2>
            <p className="text-xl text-gray-600">Mis videos y contenido más popular</p>
          </div>

          <EditableElement
            isEditing={isEditing}
            onEdit={() => openEditModal("featuredContent", "media", data.featuredContent)}
          >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.featuredContent.map((content: any, index: number) => (
                <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
                  <div className="relative">
                    <img
                      src={content.thumbnail || "/placeholder.svg"}
                      alt={content.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        onClick={() => window.open(content.url, "_blank")}
                        className="bg-white/90 text-black hover:bg-white"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Ver
                      </Button>
                    </div>
                    <Badge className="absolute top-2 right-2 bg-black/70 text-white">
                      {content.type === "youtube" ? "YouTube" : "TikTok"}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{content.title}</h3>
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm">{content.views} vistas</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </EditableElement>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Paquetes de Colaboración</h2>
            <p className="text-xl text-gray-600">Elige el paquete que mejor se adapte a tus necesidades</p>
          </div>

          <EditableElement isEditing={isEditing} onEdit={() => openEditModal("services", "list", data.services)}>
            <div className="grid md:grid-cols-3 gap-8">
              {data.services.map((service: any, index: number) => (
                <Card
                  key={index}
                  className={`relative hover:shadow-xl transition-all duration-300 ${index === 1 ? "ring-2 ring-purple-500 scale-105" : ""}`}
                >
                  {index === 1 && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1">
                        Más Popular
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <div className="text-4xl font-bold text-purple-600 mb-2">
                        {service.currency === "USD" ? "$" : service.currency === "EUR" ? "€" : "$"}
                        {service.price}
                      </div>
                      <p className="text-gray-500">por campaña</p>
                    </div>

                    <div className="space-y-3 mb-8">
                      {service.includes.map((item: string, itemIndex: number) => (
                        <div key={itemIndex} className="flex items-start space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className={`w-full ${
                        index === 1
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                          : "bg-gray-900 hover:bg-gray-800 text-white"
                      }`}
                      onClick={() =>
                        openWhatsApp(
                          `Hola, me interesa el ${service.title} por ${service.currency === "USD" ? "$" : service.currency === "EUR" ? "€" : "$"}${service.price}`,
                        )
                      }
                    >
                      Contratar Ahora
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </EditableElement>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">¿Listo para Colaborar?</h2>
            <p className="text-xl text-gray-600">Contáctame y creemos algo increíble juntos</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <MessageCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">WhatsApp</h3>
                <EditableElement
                  isEditing={isEditing}
                  onEdit={() => openEditModal("whatsappNumber", "text", data.whatsappNumber)}
                >
                  <p className="text-gray-600 mb-4">{data.whatsappNumber}</p>
                </EditableElement>
                <Button
                  onClick={() => openWhatsApp("Hola, me interesa colaborar contigo")}
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  Enviar Mensaje
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <Mail className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                <EditableElement isEditing={isEditing} onEdit={() => openEditModal("email", "text", data.email)}>
                  <p className="text-gray-600 mb-4">{data.email}</p>
                </EditableElement>
                <Button
                  variant="outline"
                  onClick={() => window.open(`mailto:${data.email}`, "_blank")}
                  className="border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                  Enviar Email
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <MapPin className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Ubicación</h3>
                <EditableElement isEditing={isEditing} onEdit={() => openEditModal("location", "text", data.location)}>
                  <p className="text-gray-600 mb-4">{data.location}</p>
                </EditableElement>
                <Button
                  variant="outline"
                  className="border-purple-200 text-purple-600 hover:bg-purple-50 bg-transparent"
                >
                  Ver en Mapa
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <EditableElement
              isEditing={isEditing}
              onEdit={() => openEditModal("creatorName", "text", data.creatorName)}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4"
            >
              {data.creatorName}
            </EditableElement>
            <EditableElement
              isEditing={isEditing}
              onEdit={() => openEditModal("tagline", "text", data.tagline)}
              className="text-gray-400 mb-6"
            >
              {data.tagline}
            </EditableElement>
            <div className="flex justify-center space-x-6 mb-8">
              {data.channels.map((channel: any, index: number) => (
                <a
                  key={index}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {channel.platform === "YouTube" && <Youtube className="w-6 h-6" />}
                  {channel.platform === "Instagram" && <Instagram className="w-6 h-6" />}
                  {channel.platform === "TikTok" && <Play className="w-6 h-6" />}
                </a>
              ))}
            </div>
            <p className="text-gray-400">© 2024 {data.creatorName}. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Edit Modal */}
      <EditModal
        isOpen={editModal.isOpen}
        onClose={() => setEditModal({ isOpen: false, field: "", type: "text", value: "" })}
        onSave={handleSave}
        field={editModal.field}
        type={editModal.type}
        value={editModal.value}
      />
    </div>
    </ProtectedPage>
  )
}
