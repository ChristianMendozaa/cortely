"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import type { Site } from "@/lib/simulate-db"
import { openWhatsApp } from "@/lib/utils/whatsapp"

const PhoneIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
)

const InstagramIcon = () => (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" strokeWidth={2} />
    <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" strokeWidth={2} />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeWidth={2} />
  </svg>
)

const FacebookIcon = () => (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" strokeWidth={2} />
  </svg>
)

const TwitterIcon = () => (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
      strokeWidth={2}
    />
  </svg>
)

const MapPinIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const MailIcon = () => (
  <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const MessageCircleIcon = () => (
  <svg className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
)

const Edit3Icon = () => (
  <svg
    className="absolute -right-1 -top-1 h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
)

const CheckIcon = () => (
  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
)

const XIcon = () => (
  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

interface SimpleV1Props {
  site: Site
  isEditing?: boolean
  onUpdate?: (updates: Partial<Site["data"]>) => void
}

interface EditableTextProps {
  value: string
  onChange: (value: string) => void
  isEditing: boolean
  className?: string
  multiline?: boolean
  placeholder?: string
}

function EditableText({
  value,
  onChange,
  isEditing,
  className = "",
  multiline = false,
  placeholder,
}: EditableTextProps) {
  const [isEditingThis, setIsEditingThis] = useState(false)
  const [tempValue, setTempValue] = useState(value)
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditingThis && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditingThis])

  const handleClick = () => {
    if (isEditing) {
      setIsEditingThis(true)
      setTempValue(value)
    }
  }

  const handleSave = () => {
    onChange(tempValue)
    setIsEditingThis(false)
  }

  const handleCancel = () => {
    setTempValue(value)
    setIsEditingThis(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      e.preventDefault()
      handleSave()
    } else if (e.key === "Escape") {
      handleCancel()
    }
  }

  if (isEditingThis) {
    return (
      <div className="relative group">
        {multiline ? (
          <Textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`${className} min-h-[80px]`}
            placeholder={placeholder}
          />
        ) : (
          <Input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={className}
            placeholder={placeholder}
          />
        )}
        <div className="absolute -right-2 -top-2 flex gap-1">
          <Button size="sm" variant="default" onClick={handleSave} className="h-6 w-6 p-0">
            <CheckIcon />
          </Button>
          <Button size="sm" variant="outline" onClick={handleCancel} className="h-6 w-6 p-0 bg-transparent">
            <XIcon />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`${className} ${isEditing ? "cursor-pointer hover:bg-muted/20 rounded p-1 -m-1 relative group" : ""}`}
      onClick={handleClick}
    >
      {value || (isEditing && placeholder ? <span className="text-muted-foreground">{placeholder}</span> : "")}
      {isEditing && <Edit3Icon />}
    </div>
  )
}

export function SimpleV1Template({ site, isEditing = false, onUpdate }: SimpleV1Props) {
  const { data } = site

  const updateContent = (section: string, field: string, value: any) => {
    if (!onUpdate) return

    const updates = {
      ...data,
      content: {
        ...data.content,
        [section]: {
          ...data.content[section as keyof typeof data.content],
          [field]: value,
        },
      },
    }
    onUpdate(updates)
  }

  const updateBasicData = (field: string, value: any) => {
    if (!onUpdate) return

    const updates = {
      ...data,
      [field]: value,
    }
    onUpdate(updates)
  }

  const updateServiceItem = (itemId: string, field: string, value: any) => {
    if (!onUpdate) return

    const updatedItems = data.content.services.items.map((item) =>
      item.id === itemId ? { ...item, [field]: value } : item,
    )

    updateContent("services", "items", updatedItems)
  }

  const handleWhatsAppClick = (section: string) => {
    const phone = data.whatsapp || data.content.contact.whatsapp
    if (phone) {
      openWhatsApp({
        phone,
        customMessage: `¡Hola! Me interesa contactar desde la sección ${section} de ${data.name}`,
      })
    }
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${data.content.hero.backgroundImage || "/hero-background.jpg"})`,
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <EditableText
            value={data.content.hero.title}
            onChange={(value) => updateContent("hero", "title", value)}
            isEditing={isEditing}
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
            placeholder="Título principal"
          />

          <EditableText
            value={data.content.hero.subtitle}
            onChange={(value) => updateContent("hero", "subtitle", value)}
            isEditing={isEditing}
            className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto"
            multiline
            placeholder="Subtítulo descriptivo"
          />

          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
            onClick={() => handleWhatsAppClick("hero")}
          >
            <MessageCircleIcon />
            <EditableText
              value={data.content.hero.ctaText}
              onChange={(value) => updateContent("hero", "ctaText", value)}
              isEditing={isEditing}
              className="text-white"
              placeholder="Texto del botón"
            />
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <EditableText
                  value={data.content.about.title}
                  onChange={(value) => updateContent("about", "title", value)}
                  isEditing={isEditing}
                  className="text-3xl md:text-4xl font-bold mb-6 text-gray-900"
                  placeholder="Título de la sección"
                />

                <EditableText
                  value={data.content.about.content}
                  onChange={(value) => updateContent("about", "content", value)}
                  isEditing={isEditing}
                  className="text-lg text-gray-600 leading-relaxed"
                  multiline
                  placeholder="Descripción sobre tu negocio..."
                />
              </div>

              <div className="relative">
                <img
                  src={data.content.about.image || "/about-image.jpg"}
                  alt="Sobre nosotros"
                  className="rounded-lg shadow-lg w-full"
                />
                {isEditing && (
                  <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                    <div className="bg-white/90 px-3 py-1 rounded text-sm font-medium">Cambiar imagen</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <EditableText
              value={data.content.services.title}
              onChange={(value) => updateContent("services", "title", value)}
              isEditing={isEditing}
              className="text-3xl md:text-4xl font-bold mb-4 text-gray-900"
              placeholder="Título de servicios"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {data.content.services.items.map((service) => (
              <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-100 relative">
                  <img
                    src={service.image || `/service-${service.id}.jpg`}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  {isEditing && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                      <div className="bg-white/90 px-3 py-1 rounded text-sm font-medium">Cambiar imagen</div>
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <EditableText
                      value={service.title}
                      onChange={(value) => updateServiceItem(service.id, "title", value)}
                      isEditing={isEditing}
                      className="text-xl font-semibold text-gray-900"
                      placeholder="Nombre del servicio"
                    />
                    {service.price && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        <EditableText
                          value={service.price}
                          onChange={(value) => updateServiceItem(service.id, "price", value)}
                          isEditing={isEditing}
                          className="text-green-800"
                          placeholder="$99"
                        />
                      </Badge>
                    )}
                  </div>

                  <EditableText
                    value={service.description}
                    onChange={(value) => updateServiceItem(service.id, "description", value)}
                    isEditing={isEditing}
                    className="text-gray-600 mb-4"
                    multiline
                    placeholder="Descripción del servicio..."
                  />

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => handleWhatsAppClick("servicios")}
                  >
                    <MessageCircleIcon />
                    Consultar
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <EditableText
              value={data.content.contact.title}
              onChange={(value) => updateContent("contact", "title", value)}
              isEditing={isEditing}
              className="text-3xl md:text-4xl font-bold mb-12 text-white"
              placeholder="Título de contacto"
            />

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {/* WhatsApp */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <PhoneIcon />
                </div>
                <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
                <EditableText
                  value={data.content.contact.whatsapp}
                  onChange={(value) => updateContent("contact", "whatsapp", value)}
                  isEditing={isEditing}
                  className="text-gray-300"
                  placeholder="+52 1234567890"
                />
              </div>

              {/* Email */}
              {data.content.contact.email && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MailIcon />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Email</h3>
                  <EditableText
                    value={data.content.contact.email}
                    onChange={(value) => updateContent("contact", "email", value)}
                    isEditing={isEditing}
                    className="text-gray-300"
                    placeholder="contacto@negocio.com"
                  />
                </div>
              )}

              {/* Address */}
              {data.content.contact.address && (
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPinIcon />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ubicación</h3>
                  <EditableText
                    value={data.content.contact.address}
                    onChange={(value) => updateContent("contact", "address", value)}
                    isEditing={isEditing}
                    className="text-gray-300"
                    multiline
                    placeholder="Dirección del negocio"
                  />
                </div>
              )}
            </div>

            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 px-8 py-3 text-lg"
              onClick={() => handleWhatsAppClick("contacto")}
            >
              <MessageCircleIcon />
              Contactar por WhatsApp
            </Button>

            {/* Social Media */}
            {(data.social?.instagram || data.social?.facebook || data.social?.twitter) && (
              <div className="mt-12 pt-8 border-t border-gray-700">
                <p className="text-gray-400 mb-6">Síguenos en redes sociales</p>
                <div className="flex justify-center gap-6">
                  {data.social?.instagram && (
                    <a
                      href={`https://instagram.com/${data.social.instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors"
                    >
                      <InstagramIcon />
                    </a>
                  )}
                  {data.social?.facebook && (
                    <a
                      href={`https://facebook.com/${data.social.facebook}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    >
                      <FacebookIcon />
                    </a>
                  )}
                  {data.social?.twitter && (
                    <a
                      href={`https://twitter.com/${data.social.twitter.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-sky-600 rounded-full flex items-center justify-center hover:bg-sky-700 transition-colors"
                    >
                      <TwitterIcon />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <EditableText
            value={data.name}
            onChange={(value) => updateBasicData("name", value)}
            isEditing={isEditing}
            className="text-xl font-bold mb-2 text-white"
            placeholder="Nombre del negocio"
          />
          <p className="text-gray-400 text-sm">
            © 2024 {data.name}. Todos los derechos reservados. Página creada con PáginasFácil.
          </p>
        </div>
      </footer>
    </div>
  )
}
