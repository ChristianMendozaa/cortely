"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EditModal } from "@/components/ui/edit-modal"
import type { ListField } from "@/components/ui/edit-modal"
import { ProtectedPage } from "../protected-page"

const stopKeys = (e: React.KeyboardEvent) => e.stopPropagation()

// Icons
const ScaleIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-5v.01M12 2l-6 2v.01M18 4v.01" />
  </svg>
)
const BuildingIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
)
const UsersIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
  </svg>
)
const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)
const CalculatorIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2zm2 8h2m2 0h2m-6 4h2m2 0h2" />
  </svg>
)
const HeartIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
)
const TrophyIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>
)
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
)
const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)
const MapPinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const StarIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)
const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
)
const ChevronDownIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
)

// util: ids para listas que no lo traigan
const genId = () => Math.random().toString(36).slice(2, 10)

// íconos permitidos para Áreas
const allowedIcons = ["scale", "building", "users", "shield", "calculator", "heart"] as const

type LawFirmData = {
  blueprint: "law-firm-v1"
  name?: string
  description?: string
  content?: Record<string, any>
}

interface LawFirmV1Props {
  site: { template: string; status?: "draft" | "published" | "paused"; data: LawFirmData }
  isEditing?: boolean
  onUpdate?: (updates: LawFirmData) => void
  onContactEvent?: (payload: Record<string, any>) => void // ← NUEVO
}

// Mapeo de iconos por clave declarada en content.practiceAreas.areas[i].icon
const iconMap: Record<string, React.FC> = {
  scale: ScaleIcon,
  building: BuildingIcon,
  users: UsersIcon,
  shield: ShieldIcon,
  calculator: CalculatorIcon,
  heart: HeartIcon,
}


export function LawFirmV1Template({ site, isEditing = false, onUpdate, onContactEvent }: LawFirmV1Props) {
  // estado
  const [editModal, setEditModal] = useState<{
    isOpen: boolean
    type: string
    field: string
    value: any
    title: string
    listSchema?: { fields: ListField[]; addLabel?: string }
    transformIn?: (value: any) => any[]
    transformOut?: (items: any[]) => any
    objectSchema?: { fields: ListField[] }          // 👈 NUEVO
  }>({
    isOpen: false,
    type: "",
    field: "",
    value: "",
    title: "",
  })

  const [isSaving, setIsSaving] = useState(false)
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)

  const data = site?.data as LawFirmData
  const content = data?.content ?? {}
  const hero = content?.hero ?? {}
  const practiceAreas = content?.practiceAreas ?? {}
  const industries = content?.industries ?? {}
  const team = content?.team ?? {}
  const successCases = content?.successCases ?? {}
  const testimonials = content?.testimonials ?? {}
  const recognition = content?.recognition ?? {}
  const clients = content?.clients ?? {}
  const publications = content?.publications ?? {}
  const faq = content?.faq ?? {}
  const contact = content?.contact ?? {}
  const footer = content?.footer ?? {}

  // openEditModal
  const openEditModal = (
    type: string,
    field: string,
    value: any,
    title: string,
    extra?: {
      listSchema?: { fields: ListField[]; addLabel?: string }
      transformIn?: (value: any) => any[]
      transformOut?: (items: any[]) => any
      objectSchema?: { fields: ListField[] }        // 👈 NUEVO
    }
  ) => {
    setEditModal({ isOpen: true, type, field, value, title, ...extra })
  }

  const handleSave = async (newValue: any) => {
    if (!onUpdate) return
    setIsSaving(true)
    try {
      const updates: LawFirmData = structuredClone(data ?? { blueprint: "law-firm-v1", content: {} })
      const path = editModal.field.split(".")
      let curr: any = updates

      for (let i = 0; i < path.length - 1; i++) {
        const key = path[i]
        if (curr[key] == null || typeof curr[key] !== "object") curr[key] = {}
        curr = curr[key]
      }

      // 👇 importante: no volver a transformar
      curr[path[path.length - 1]] = newValue

      onUpdate(updates)
      setEditModal({ isOpen: false, type: "", field: "", value: "", title: "" })
    } finally {
      setIsSaving(false)
    }
  }

  // Lee la base desde env y quita slashes finales
  // Quita slashes finales
  const IMG_BASE = (process.env.NEXT_PUBLIC_SERVER_IMAGES_URL || "").replace(/\/+$/, "");

  // Sube a tu API y devuelve { id, url? }
  const uploadImageFromBlueprint = async (file: File): Promise<{ id: string; url?: string }> => {
    const form = new FormData();
    form.append("file", file);
    form.append("convert_webp", "true");

    const res = await fetch(`${IMG_BASE}/upload-image/`, {
      method: "POST",
      body: form,
      // Si tu API usa cookie de sesión:
      //credentials: "include",
      // Si usa Bearer token, descomenta:
      // headers: { Authorization: `Bearer ${token}` },
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Upload failed (${res.status}): ${text || "sin detalle"}`);
    }

    const json = await res.json().catch(() => ({}));
    if (!json?.id) throw new Error("La API no devolvió 'id'");

    return { id: json.id, url: `${IMG_BASE}/${json.id}` };
  };

  // Si recibimos un id => compone la URL; si ya es URL absoluta, la deja igual (retrocompat)
  const toImgUrl = (value?: string) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `${IMG_BASE}/${value}`;
  };

  // EditableElement props
  const EditableElement = ({
    children,
    type,
    field,
    value,
    title,
    className = "",
    extras,
  }: {
    children: React.ReactNode
    type: string
    field: string
    value: any
    title: string
    className?: string
    extras?: {
      listSchema?: { fields: ListField[]; addLabel?: string }
      transformIn?: (value: any) => any[]
      transformOut?: (items: any[]) => any
      objectSchema?: { fields: ListField[] }        // 👈 NUEVO
    }
  }) => {
    if (!isEditing) return <div className={className}>{children}</div>
    return (
      <div
        className={`${className} relative group cursor-pointer hover:bg-white/5 rounded p-2 -m-2 transition-colors`}
        onClick={() => openEditModal(type, field, value, title, extras)}
      >
        {children}
        <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white text-gray-900 p-1 rounded shadow-lg">
            <EditIcon />
          </div>
        </div>
      </div>
    )
  }

  // WhatsApp con mensaje
  const waHrefWithMessage = (phone?: string, message?: string) => {
    if (!phone) return "#"
    const number = phone.replace(/[^\d]/g, "")
    const text = encodeURIComponent(message || "")
    return `https://wa.me/${number}${text ? `?text=${text}` : ""}`
  }

  // Emite contacto explícito (coincide con tu orquestador)
  const emitContact = (info: {
    method: "whatsapp" | "email" | "tel" | "link"
    href: string
    section: string
    label?: string
  }) => {
    onContactEvent?.({
      ...info,
      source: "explicit",
      blueprint: site?.template,
    })
  }

  // --- Formulario de Consulta (estado y helpers) ---
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    privacy: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const setField = (key: keyof typeof form, value: any) =>
    setForm((f) => ({ ...f, [key]: value }))

  const contactCardRef = useRef<HTMLDivElement>(null)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const readFormFromDom = () => {
    const root = contactCardRef.current
    if (!root) return null
    const q = <T extends HTMLElement = HTMLElement>(sel: string) =>
      root.querySelector(sel) as T | null

    const byPh = (ph?: string) =>
      (ph ? q<HTMLInputElement | HTMLTextAreaElement>(`[placeholder="${ph}"]`)?.value : "") || ""

    const name = byPh(content.contact.formFields.name)
    const company = byPh(content.contact.formFields.company)
    const email = byPh(content.contact.formFields.email)
    const phone = byPh(content.contact.formFields.phone)
    const message = byPh(content.contact.formFields.message)
    const subject = (q<HTMLSelectElement>("select")?.value || "").trim()
    const privacy = !!q<HTMLInputElement>("#privacy-law-firm")?.checked

    return { name, company, email, phone, subject, message, privacy }
  }

  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
  const phoneDigits = (v: string) => v.replace(/[^\d]/g, "")

  const validateValues = (v: ReturnType<typeof readFormFromDom>) => {
    const e: Record<string, string> = {}
    if (!v) return { ok: false, errors: { general: "No se pudo leer el formulario" } }
    if (!v.name.trim()) e.name = "Requerido"
    if (!v.email.trim()) e.email = "Requerido"
    else if (!emailOk(v.email)) e.email = "Email inválido"
    if (!v.phone.trim()) e.phone = "Requerido"
    else if (phoneDigits(v.phone).length < 6) e.phone = "Teléfono inválido"
    if (!v.subject || v.subject === "Seleccione un área") e.subject = "Seleccione un área"
    if (!v.message.trim()) e.message = "Requerido"
    if (!v.privacy) e.privacy = "Debe aceptar la política de privacidad"
    return { ok: Object.keys(e).length === 0, errors: e }
  }

  const buildWaMessageFrom = (v: NonNullable<ReturnType<typeof readFormFromDom>>) => {
    const firma = data?.name || "la firma"
    return `Consulta desde el sitio web de ${firma}

Nombre: ${v.name}
Empresa: ${v.company || "-"}
Email: ${v.email}
Teléfono: ${v.phone}
Área/Asunto: ${v.subject}
Mensaje:
${v.message}

He leído y acepto la política de privacidad: ${v.privacy ? "Sí" : "No"}`
  }

  const handleUncontrolledSubmit = (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault()
    const values = readFormFromDom()
    const { ok, errors } = validateValues(values)
    setFormErrors(errors)
    if (!ok || !values) return

    const href = waHrefWithMessage(content?.contact?.whatsapp, buildWaMessageFrom(values))

    if (!content?.contact?.whatsapp) {
      // feedback rápido si falta el número
      alert("Falta configurar un número de WhatsApp en content.contact.whatsapp")
      return
    }

    emitContact({
      method: "whatsapp",
      href,
      section: "contact_form",
      label: "Enviar consulta por WhatsApp",
    })

    // navegación directa -> menos probabilidades de popup bloqueado
    window.location.href = href
  }

  const validateForm = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = "Requerido"
    if (!form.email.trim()) e.email = "Requerido"
    else if (!emailOk(form.email)) e.email = "Email inválido"
    if (!form.phone.trim()) e.phone = "Requerido"
    else if (phoneDigits(form.phone).length < 6) e.phone = "Teléfono inválido"
    if (!form.subject.trim()) e.subject = "Seleccione un área"
    if (!form.message.trim()) e.message = "Requerido"
    if (!form.privacy) e.privacy = "Debe aceptar la política de privacidad"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const buildWaMessage = () => {
    const firma = data?.name || "la firma"
    return (
      `Consulta desde el sitio web de ${firma}

Nombre: ${form.name}
Empresa: ${form.company || "-"}
Email: ${form.email}
Teléfono: ${form.phone}
Área/Asunto: ${form.subject}
Mensaje:
${form.message}

He leído y acepto la política de privacidad: ${form.privacy ? "Sí" : "No"}`
    )
  }

  const handleSendWhatsApp = () => {
    if (!validateForm()) return

    const msg = buildWaMessage()
    const href = waHrefWithMessage(content?.contact?.whatsapp, msg)

    // Emitimos evento SOLO si pasó validación
    emitContact({
      method: "whatsapp",
      href,
      section: "contact_form",
      label: "Enviar consulta por WhatsApp",
    })

    // Abrimos WhatsApp
    if (href && href !== "#") {
      window.open(href, "_blank", "noopener,noreferrer")
    }
  }

  // Helpers para links en modo publicado
  const waHref = (phone?: string) =>
    phone ? `https://wa.me/${phone.replace(/[^\d]/g, "")}` : "#"

  const mailHref = (email?: string, subject?: string) =>
    email ? `mailto:${email}?subject=${encodeURIComponent(subject || "")}` : "#"

  const telHref = (phone?: string) =>
    phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "#"

  const PageShell = ({ children }: { children: React.ReactNode }) =>
    isEditing ? <ProtectedPage>{children}</ProtectedPage> : <>{children}</>


  // Fuerza protocolo para links externos
  const toExternalUrl = (u?: string) => {
    if (!u) return "#"
    const s = u.trim()
    if (/^https?:\/\//i.test(s)) return s
    return `https://${s.replace(/^\/+/, "")}`
  }

  return (
    <PageShell>
        <div className="min-h-screen bg-gray-900 text-white">
          {/* Header */}
          <header className={`bg-black/90 backdrop-blur-sm ${isEditing ? "relative" : "fixed"} w-full ${isEditing ? "" : "top-0"} ${isEditing ? "z-10" : "z-40"} border-b border-gray-800`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <EditableElement type="text" field="name" value={data.name} title="Nombre de la firma">
                  <div className="text-xl font-bold">{data.name}</div>
                </EditableElement>

                <nav className="hidden md:flex items-center space-x-8">
                  <a href="#areas" className="text-gray-300 hover:text-white transition-colors">Áreas</a>
                  <a href="#equipo" className="text-gray-300 hover:text-white transition-colors">Equipo</a>
                  <a href="#casos" className="text-gray-300 hover:text-white transition-colors">Casos</a>
                  <a href="#publicaciones" className="text-gray-300 hover:text-white transition-colors">Publicaciones</a>
                  <a href="#clientes" className="text-gray-300 hover:text-white transition-colors">Clientes</a>
                  <a href="#contacto" className="text-gray-300 hover:text-white transition-colors">Contacto</a>
                </nav>

                {/* Botón Contactar (WhatsApp) */}
                {!isEditing ? (() => {
                  const defaultMsg =
                    `Hola, quiero contactar a ${data?.name || "la firma"}` +
                    (hero?.subtitle ? ` sobre: ${hero.subtitle}` : "") +
                    `.`
                  const href = waHrefWithMessage(content?.contact?.whatsapp, defaultMsg)

                  return (
                    <a
                      className="inline-flex"
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      data-contact-explicit="1"
                      onClick={() =>
                        emitContact({
                          method: "whatsapp",
                          href,
                          section: "header",
                          label: "Contactar (header)",
                        })
                      }
                    >
                      <Button className="bg-green-500 text-black hover:bg-green-400">
                        <PhoneIcon />
                        <span className="ml-2">Contactar</span>
                      </Button>
                    </a>
                  )
                })() : (
                  <Button className="bg-green-500 text-black hover:bg-green-400" disabled>
                    <PhoneIcon />
                    <span className="ml-2">Contactar</span>
                  </Button>
                )}
              </div>
            </div>
          </header>

          {/* Hero Section con backgroundImage */}
          <section
            className={`relative min-h-screen flex items-center justify-center bg-gray-900 ${isEditing ? "pt-0" : "pt-16"}`}
            style={{
              backgroundImage: hero?.backgroundImage ? `url(${toImgUrl(hero.backgroundImage)})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Capa oscura sin capturar eventos */}
            <div className="absolute inset-0 bg-black/60 pointer-events-none" />

            {/* Hotspot de edición para el background (solo en modo edición) */}
            {isEditing && (
              <button
                type="button"
                aria-label="Editar imagen de fondo (hero)"
                className="absolute inset-0 z-30 md:hidden"
                onClick={() =>
                  openEditModal(
                    "image",
                    "content.hero.backgroundImage",
                    hero?.backgroundImage,
                    "Imagen de fondo (hero)"
                  )
                }
              />
            )}
            {/* Botón flotante visible en todas las pantallas */}
            {isEditing && (
              <button
                type="button"
                onClick={() =>
                  openEditModal(
                    "image",
                    "content.hero.backgroundImage",
                    hero?.backgroundImage,
                    "Imagen de fondo (hero)"
                  )
                }
                className="absolute top-3 right-3 z-40 px-2 py-1 text-xs rounded-md
                          bg-black/60 text-white backdrop-blur border border-white/20"
              >
                Cambiar portada
              </button>
            )}

            {/* Contenido sobre el hotspot (clickeable normalmente) */}
            <div
              className={
                `container mx-auto px-4 sm:px-6 lg:px-8 relative z-20
                pt-24 sm:pt-32 md:pt-40      /* <-- separa el título del navbar */
                ${isEditing ? 'pointer-events-none md:pointer-events-auto' : ''}`
              }
            >
              <div className="max-w-5xl mx-auto text-center">
                <EditableElement type="text" field="content.hero.title" value={content.hero.title} title="Nombre de la firma">
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white">{content.hero.title}</h1>
                </EditableElement>
                <EditableElement type="text" field="content.hero.subtitle" value={content.hero.subtitle} title="Subtítulo principal">
                  <p className="text-2xl sm:text-3xl text-gray-300 mb-6">{content.hero.subtitle}</p>
                </EditableElement>
                <EditableElement type="textarea" field="content.hero.description" value={content.hero.description} title="Descripción principal">
                  <p className="text-lg text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">{content.hero.description}</p>
                </EditableElement>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                  {/* CTA primaria -> WhatsApp con mensaje */}
                  {!isEditing ? (() => {
                    const defaultMsg =
                      `Hola, quiero agendar una consulta con ${data?.name || "la firma"}` +
                      (hero?.subtitle ? ` sobre: ${hero.subtitle}` : "") +
                      `.`
                    const href = waHrefWithMessage(content?.contact?.whatsapp, defaultMsg)

                    return (
                      <a
                        className="inline-flex"
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        data-contact-explicit="1"
                        onClick={() =>
                          emitContact({
                            method: "whatsapp",
                            href,
                            section: "hero",
                            label: content?.hero?.ctaPrimary || "Agendar consulta"
                          })
                        }
                      >
                        <Button size="lg" className="bg-green-500 text-black hover:bg-green-400 px-8 py-4 text-lg font-semibold">
                          <PhoneIcon />
                          <EditableElement
                            type="text"
                            field="content.hero.ctaPrimary"
                            value={content.hero.ctaPrimary}
                            title="Botón principal"
                            className="ml-2"
                          >
                            {content.hero.ctaPrimary}
                          </EditableElement>
                        </Button>
                      </a>
                    )
                  })() : (
                    <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-8 py-4 text-lg font-semibold">
                      <PhoneIcon />
                      <EditableElement
                        type="text"
                        field="content.hero.ctaPrimary"
                        value={content.hero.ctaPrimary}
                        title="Botón principal"
                        className="ml-2"
                      >
                        {content.hero.ctaPrimary}
                      </EditableElement>
                    </Button>
                  )}

                  {/* CTA secundaria -> Email */}
                  {!isEditing ? (
                    <a
                      href={mailHref(content.contact.email, content?.hero?.title || data?.name)}
                      data-contact-explicit="1"
                      onClick={() =>
                        emitContact({
                          method: "email",
                          href: mailHref(content.contact.email, content?.hero?.title || data?.name),
                          section: "hero",
                          label: content?.hero?.ctaSecondary || "Contactar por email"
                        })
                      }
                    >
                      <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent">
                        <MailIcon />
                        <EditableElement type="text" field="content.hero.ctaSecondary" value={content.hero.ctaSecondary} title="Botón secundario" className="ml-2">
                          {content.hero.ctaSecondary}
                        </EditableElement>
                      </Button>
                    </a>
                  ) : (
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent">
                      <MailIcon />
                      <EditableElement type="text" field="content.hero.ctaSecondary" value={content.hero.ctaSecondary} title="Botón secundario" className="ml-2">
                        {content.hero.ctaSecondary}
                      </EditableElement>
                    </Button>
                  )}
                </div>

                {/* Metrics */}
                <EditableElement
                  type="list"
                  field="content.hero.metrics"
                  value={content.hero.metrics}
                  title="Métricas de la firma"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar métrica",
                      fields: [
                        { key: "number", label: "Número" },
                        { key: "label", label: "Etiqueta" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i) => ({
                        number: String(i.number || "").trim(),
                        label: String(i.label || "").trim(),
                      })),
                  }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
                    {(hero?.metrics ?? []).map((metric, index) => (
                      <div key={index} className="text-center">
                        <div className="text-4xl font-bold text-white mb-2">{metric.number}</div>
                        <div className="text-gray-300">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Practice Areas con iconos correctos */}
          <section id="areas" className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.practiceAreas.title" value={content.practiceAreas.title} title="Título de áreas de práctica">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.practiceAreas.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.practiceAreas.subtitle" value={content.practiceAreas.subtitle} title="Subtítulo de áreas de práctica">
                    <p className="text-xl text-gray-400">{content.practiceAreas.subtitle}</p>
                  </EditableElement>
                </div>

                <EditableElement
                  type="list"
                  field="content.practiceAreas.areas"
                  value={content.practiceAreas.areas}
                  title="Áreas de práctica"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar área",
                      fields: [
                        { key: "title", label: "Título" },
                        { key: "description", label: "Descripción", type: "textarea" },
                        { key: "icon", label: "Icono (scale, building, users, shield, calculator, heart)" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        title: String(i.title || "").trim(),
                        description: String(i.description || "").trim(),
                        icon: allowedIcons.includes((i.icon || "").trim()) ? (i.icon || "").trim() : "scale",
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(practiceAreas?.areas ?? []).map((area) => {
                      const Icon = iconMap[area.icon] || ScaleIcon
                      return (
                        <Card key={area.id} className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all hover:transform hover:scale-105">
                          <CardHeader>
                            <div className="flex items-center mb-4">
                              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                                <Icon />
                              </div>
                            </div>
                            <CardTitle className="text-white text-xl">{area.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <p className="text-gray-300">{area.description}</p>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Industries */}
          <section className="py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.industries.title" value={content.industries.title} title="Título de industrias">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.industries.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.industries.subtitle" value={content.industries.subtitle} title="Subtítulo de industrias">
                    <p className="text-xl text-gray-400">{content.industries.subtitle}</p>
                  </EditableElement>
                </div>

                <EditableElement
                  type="list"
                  field="content.industries.sectors"
                  value={content.industries.sectors}
                  title="Sectores"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar sector",
                      fields: [
                        { key: "name", label: "Nombre" },
                        { key: "description", label: "Descripción", type: "textarea" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        name: String(i.name || "").trim(),
                        description: String(i.description || "").trim(),
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(industries?.sectors ?? []).map((sector) => (
                      <div key={sector.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <h3 className="text-xl font-semibold text-white mb-3">{sector.name}</h3>
                        <p className="text-gray-300">{sector.description}</p>
                      </div>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Team */}
          <section id="equipo" className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.team.title" value={content.team.title} title="Título del equipo">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.team.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.team.subtitle" value={content.team.subtitle} title="Subtítulo del equipo">
                    <p className="text-xl text-gray-400">{content.team.subtitle}</p>
                  </EditableElement>
                </div>

                <EditableElement
                  type="list"
                  field="content.team.members"
                  value={content.team.members}
                  title="Miembros del equipo"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar miembro",
                      fields: [
                        { key: "name", label: "Nombre" },
                        { key: "position", label: "Cargo" },
                        { key: "specialty", label: "Especialidad" },
                        { key: "credentials", label: "Credenciales" },
                        { key: "image", label: "Foto del miembro", type: "image" }, // ⬅️ ahora archivo
                        { key: "bio", label: "Biografía", type: "textarea" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        name: String(i.name || "").trim(),
                        position: String(i.position || "").trim(),
                        specialty: String(i.specialty || "").trim(),
                        credentials: String(i.credentials || "").trim(),
                        image: String(i.image || "").trim(), // guardamos id o URL tal cual
                        bio: String(i.bio || "").trim(),
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(team?.members ?? []).map((member) => (
                      <Card key={member.id} className="bg-gray-800 border-gray-700 overflow-hidden">
                        <div className="aspect-square bg-gray-700 relative">
                          <img
                            src={toImgUrl(member.image) || "/placeholder.svg"}
                            alt={member.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                          <p className="text-gray-400 mb-2">{member.position}</p>
                          <p className="text-gray-300 font-medium mb-3">{member.specialty}</p>
                          <p className="text-gray-400 text-sm mb-4">{member.credentials}</p>
                          <p className="text-gray-300 text-sm">{member.bio}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Success Cases */}
          <section id="casos" className="py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.successCases.title" value={content.successCases.title} title="Título de casos de éxito">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.successCases.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.successCases.subtitle" value={content.successCases.subtitle} title="Subtítulo de casos de éxito">
                    <p className="text-xl text-gray-400">{content.successCases.subtitle}</p>
                  </EditableElement>
                </div>
                <EditableElement
                  type="list"
                  field="content.successCases.cases"
                  value={content.successCases.cases}
                  title="Casos de éxito"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar caso",
                      fields: [
                        { key: "title", label: "Título" },
                        { key: "description", label: "Descripción", type: "textarea" },
                        { key: "impact", label: "Impacto", type: "textarea" },
                        { key: "year", label: "Año" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        title: String(i.title || "").trim(),
                        description: String(i.description || "").trim(),
                        impact: String(i.impact || "").trim(),
                        year: String(i.year || "").trim(),
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(successCases?.cases ?? []).map((case_) => (
                      <Card key={case_.id} className="bg-gray-800 border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <TrophyIcon />
                            <Badge variant="secondary" className="bg-gray-700 text-gray-300">{case_.year}</Badge>
                          </div>
                          <h3 className="text-xl font-semibold text-white mb-3">{case_.title}</h3>
                          <p className="text-gray-300 mb-4">{case_.description}</p>
                          <div className="bg-gray-700 p-3 rounded">
                            <p className="text-sm text-gray-300 font-medium">Impacto:</p>
                            <p className="text-sm text-gray-400">{case_.impact}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement type="text" field="content.testimonials.title" value={content.testimonials.title} title="Título de testimonios">
                  <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{content.testimonials.title}</h2>
                </EditableElement>

                <EditableElement
                  type="list"
                  field="content.testimonials.items"
                  value={content.testimonials.items}
                  title="Testimonios"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar testimonio",
                      fields: [
                        { key: "name", label: "Nombre" },
                        { key: "company", label: "Empresa" },
                        { key: "testimonial", label: "Testimonio", type: "textarea" },
                        { key: "rating", label: "Calificación (1-5)", type: "number", min: 1, max: 5, step: 1 },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        name: String(i.name || "").trim(),
                        company: String(i.company || "").trim(),
                        testimonial: String(i.testimonial || "").trim(),
                        rating: Math.min(5, Math.max(1, Number(i.rating ?? 5))),
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {(testimonials?.items ?? []).map((testimonial) => (
                      <Card key={testimonial.id} className="bg-gray-800 border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (<StarIcon key={i} className="text-yellow-400" />))}
                          </div>
                          <p className="text-gray-300 mb-4 italic text-lg">"{testimonial.testimonial}"</p>
                          <div>
                            <p className="font-semibold text-white">{testimonial.name}</p>
                            <p className="text-gray-400">{testimonial.company}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Recognition */}
          <section className="py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement type="text" field="content.recognition.title" value={content.recognition.title} title="Título de reconocimientos">
                  <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{content.recognition.title}</h2>
                </EditableElement>

                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-semibold mb-8 text-center">Premios y Rankings</h3>
                    <EditableElement
                      type="list"
                      field="content.recognition.awards"
                      value={content.recognition.awards}
                      title="Premios y reconocimientos"
                      extras={{
                        listSchema: {
                          addLabel: "Agregar premio",
                          fields: [
                            { key: "title", label: "Título" },
                            { key: "description", label: "Descripción", type: "textarea" },
                            { key: "year", label: "Año" },
                          ],
                        },
                        transformOut: (items) =>
                          (items || []).map((i: any) => ({
                            id: i.id ?? genId(),
                            title: String(i.title || "").trim(),
                            description: String(i.description || "").trim(),
                            year: String(i.year || "").trim(),
                          })),
                      }}
                    >
                      <div className="space-y-6">
                        {(recognition?.awards ?? []).map((award) => (
                          <div key={award.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="text-xl font-semibold text-white">{award.title}</h4>
                              <Badge variant="secondary" className="bg-gray-700 text-gray-300">{award.year}</Badge>
                            </div>
                            <p className="text-gray-300">{award.description}</p>
                          </div>
                        ))}
                      </div>
                    </EditableElement>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold mb-8 text-center">Membresías</h3>
                    <EditableElement
                      type="list"
                      field="content.recognition.memberships"
                      value={content.recognition.memberships}
                      title="Membresías"
                      extras={{
                        listSchema: { addLabel: "Agregar membresía", fields: [{ key: "value", label: "Membresía" }] },
                        transformIn: (arr: string[]) => (arr || []).map((s) => ({ value: s })),
                        transformOut: (items) => (items || []).map((i: any) => String(i.value || "").trim()).filter(Boolean),
                      }}
                    >
                      <div className="space-y-4">
                        {(recognition?.memberships ?? []).map((membership, index) => (
                          <div key={index} className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                            <p className="text-gray-300">{membership}</p>
                          </div>
                        ))}
                      </div>
                    </EditableElement>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Publications */}
          <section id="publicaciones" className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.publications.title" value={content.publications.title} title="Título de publicaciones">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.publications.title}</h2>
                  </EditableElement>
                </div>

                <EditableElement
                  type="list"
                  field="content.publications.items"
                  value={content.publications.items}
                  title="Publicaciones"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar publicación",
                      fields: [
                        { key: "title", label: "Título" },
                        { key: "type", label: "Tipo (Artículo, Entrevista…)" },
                        { key: "publication", label: "Medio" },
                        { key: "date", label: "Fecha" },
                        { key: "url", label: "URL" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        title: String(i.title || "").trim(),
                        type: String(i.type || "").trim(),
                        publication: String(i.publication || "").trim(),
                        date: String(i.date || "").trim(),
                        url: String(i.url || "").trim(),
                      })),
                  }}
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {(publications?.items ?? []).map((item) => (
                      <Card key={item.id} className="bg-gray-800 border-gray-700">
                        <CardContent className="p-6">
                          <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                          <p className="text-gray-400 mb-2">{item.type} • {item.publication}</p>
                          <p className="text-gray-500 text-sm mb-4">{item.date}</p>
                          {item.url && (
                            <a
                              className="text-white underline"
                              href={toExternalUrl(item.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Ver más
                            </a>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Clients */}
          <section id="clientes" className="py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.clients.title" value={content.clients.title} title="Título de clientes">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.clients.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.clients.description" value={content.clients.description} title="Descripción de clientes">
                    <p className="text-xl text-gray-400">{content.clients.description}</p>
                  </EditableElement>
                </div>

                <EditableElement
                  type="list"
                  field="content.clients.logos"
                  value={content.clients.logos}
                  title="Logos de clientes"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar logo",
                      fields: [
                        { key: "name", label: "Nombre" },
                        { key: "logo", label: "Logo (imagen)", type: "image" }, // ⬅️ ahora archivo
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        name: String(i.name || "").trim(),
                        logo: String(i.logo || "").trim(), // id o URL
                      })),
                  }}
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
                    {(clients?.logos ?? []).map((c, idx) => (
                      <div key={idx} className="flex items-center justify-center p-4 bg-gray-800 rounded-lg border border-gray-700">
                        <img src={toImgUrl(c.logo)} alt={c.name} className="max-h-10 object-contain" />
                      </div>
                    ))}
                  </div>
                </EditableElement>

                <EditableElement type="text" field="content.clients.note" value={content.clients.note} title="Nota de confidencialidad">
                  <p className="text-sm text-gray-500 mt-6 text-center">{content.clients.note}</p>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <EditableElement type="text" field="content.faq.title" value={content.faq.title} title="Título de FAQ">
                  <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{content.faq.title}</h2>
                </EditableElement>

                <EditableElement
                  type="list"
                  field="content.faq.items"
                  value={content.faq.items}
                  title="Preguntas frecuentes"
                  extras={{
                    listSchema: {
                      addLabel: "Agregar pregunta",
                      fields: [
                        { key: "question", label: "Pregunta" },
                        { key: "answer", label: "Respuesta", type: "textarea" },
                      ],
                    },
                    transformOut: (items) =>
                      (items || []).map((i: any) => ({
                        id: i.id ?? genId(),
                        question: String(i.question || "").trim(),
                        answer: String(i.answer || "").trim(),
                      })),
                  }}
                >
                  <div className="space-y-4">
                    {(faq?.items ?? []).map((faq) => (
                      <div key={faq.id} className="bg-gray-800 border border-gray-700 rounded-lg">
                        <button className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-700 transition-colors" onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}>
                          <span className="text-white font-medium">{faq.question}</span>
                          <ChevronDownIcon className={`transform transition-transform ${expandedFaq === faq.id ? "rotate-180" : ""}`} />
                        </button>
                        {expandedFaq === faq.id && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-300">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </EditableElement>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contacto" className="py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <EditableElement type="text" field="content.contact.title" value={content.contact.title} title="Título de contacto">
                    <h2 className="text-4xl sm:text-5xl font-bold mb-4">{content.contact.title}</h2>
                  </EditableElement>
                  <EditableElement type="text" field="content.contact.subtitle" value={content.contact.subtitle} title="Subtítulo de contacto">
                    <p className="text-xl text-gray-400">{content.contact.subtitle}</p>
                  </EditableElement>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                  {/* Contact Form (usa labels del formFields) */}
                  <div
                    ref={contactCardRef}
                    onKeyDownCapture={stopKeys}
                    onClickCapture={(ev) => {
                      if (isEditing) return
                      const target = ev.target as HTMLElement

                      // SOLO interceptar el mailto del botón de envío
                      const mailLink = target.closest('a[href^="mailto:"]') as HTMLAnchorElement | null
                      if (mailLink) {
                        ev.preventDefault()
                        ev.stopPropagation()
                        handleUncontrolledSubmit()
                      }
                    }}
                  >
                    <Card className="bg-gray-800 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-white text-2xl">Formulario de Consulta</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.name}</label>
                            <input type="text" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={content.contact.formFields.name} />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.company}</label>
                            <input type="text" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={content.contact.formFields.company} />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.email}</label>
                            <input type="email" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={content.contact.formFields.email} />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.phone}</label>
                            <input type="tel" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={content.contact.formFields.phone} />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.subject}</label>
                          <select className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white">
                            <option>Seleccione un área</option>
                            {(practiceAreas?.areas ?? []).map((a: any) => (
                              <option key={a.id ?? genId()}>{a.title}</option>
                            ))}
                            <option>Otro</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{content.contact.formFields.message}</label>
                          <textarea rows={5} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={content.contact.formFields.message}></textarea>
                        </div>
                        <div className="flex items-start">
                          <input type="checkbox" className="mt-1 mr-3" id="privacy-law-firm" />
                          <label htmlFor="privacy-law-firm" className="text-sm text-gray-300">{content.contact.formFields.privacy}</label>
                        </div>
                        {!isEditing ? (
                          <a href={mailHref(content.contact.email, "Consulta desde sitio web")}>
                            <Button className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold">Enviar consulta</Button>
                          </a>
                        ) : (
                          <Button className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold" disabled>Enviar consulta</Button>
                        )}

                        {Object.keys(formErrors).length > 0 && (
                          <div className="mt-3 text-sm text-red-400 space-y-1">
                            {formErrors.general && <div>• {formErrors.general}</div>}
                            {formErrors.name && <div>• Nombre: {formErrors.name}</div>}
                            {formErrors.email && <div>• Email: {formErrors.email}</div>}
                            {formErrors.phone && <div>• Teléfono: {formErrors.phone}</div>}
                            {formErrors.subject && <div>• Asunto: {formErrors.subject}</div>}
                            {formErrors.message && <div>• Mensaje: {formErrors.message}</div>}
                            {formErrors.privacy && <div>• {formErrors.privacy}</div>}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-8">
                    {/* Información de Contacto */}
                    <div>
                      <h3 className="text-2xl font-semibold mb-6">Información de Contacto</h3>
                      <div className="space-y-6">
                        {/* Teléfono */}
                        <div className="flex items-center">
                          <PhoneIcon />
                          <div className="ml-4">
                            <p className="text-gray-400 text-sm">Teléfono</p>
                            <EditableElement type="text" field="content.contact.phone" value={content.contact.phone} title="Teléfono principal">
                              {!isEditing ? (
                                <a
                                  href={telHref(content.contact.phone)}
                                  className="text-white font-medium underline hover:text-gray-300"
                                  data-contact-explicit="1"
                                  onClick={() =>
                                    emitContact({
                                      method: "tel",
                                      href: telHref(content.contact.phone),
                                      section: "contact_info",
                                      label: "Llamar (contacto)"
                                    })
                                  }
                                >
                                  {content.contact.phone}
                                </a>
                              ) : (
                                <p className="text-white font-medium">{content.contact.phone}</p>
                              )}
                            </EditableElement>
                          </div>
                        </div>

                        {/* WhatsApp (nuevo) */}
                        <div className="flex items-center">
                          <PhoneIcon />
                          <div className="ml-4">
                            <p className="text-gray-400 text-sm">WhatsApp</p>
                            <EditableElement type="text" field="content.contact.whatsapp" value={content.contact.whatsapp} title="Número de WhatsApp">
                              {!isEditing ? (
                                <a
                                  href={waHrefWithMessage(contact?.whatsapp, `Hola, quisiera hacer una consulta.`)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-white font-medium underline"
                                  data-contact-explicit="1"
                                  onClick={() =>
                                    emitContact({
                                      method: "whatsapp",
                                      href: waHrefWithMessage(contact?.whatsapp, `Hola, quisiera hacer una consulta.`),
                                      section: "contact_info",
                                      label: "WhatsApp (texto)"
                                    })
                                  }
                                >
                                  {content.contact.whatsapp}
                                </a>
                              ) : (
                                <p className="text-white font-medium">{content.contact.whatsapp}</p>
                              )}
                            </EditableElement>
                          </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-center">
                          <MailIcon />
                          <div className="ml-4">
                            <p className="text-gray-400 text-sm">Email</p>
                            <EditableElement type="text" field="content.contact.email" value={content.contact.email} title="Email de contacto">
                              {!isEditing ? (
                                <a
                                  href={mailHref(content.contact.email, content?.hero?.title || data?.name)}
                                  className="text-white font-medium underline hover:text-gray-300"
                                  data-contact-explicit="1"
                                  onClick={() =>
                                    emitContact({
                                      method: "email",
                                      href: mailHref(content.contact.email, content?.hero?.title || data?.name),
                                      section: "contact_info",
                                      label: "Email (contacto)"
                                    })
                                  }
                                >
                                  {content.contact.email}
                                </a>
                              ) : (
                                <p className="text-white font-medium">{content.contact.email}</p>
                              )}
                            </EditableElement>
                          </div>
                        </div>

                        {/* Ubicación (texto + link en una sola edición) */}
                        <div className="flex items-start">
                          <MapPinIcon />
                          <div className="ml-4">
                            <p className="text-gray-400 text-sm">Ubicación</p>
                            <EditableElement
                              type="object"
                              field="content.contact.address"
                              value={content.contact.address}
                              title="Ubicación (texto y link)"
                              extras={{
                                objectSchema: {
                                  fields: [
                                    { key: "text", label: "Texto de la ubicación" },
                                    { key: "url", label: "Link de Google Maps" },
                                  ],
                                },
                              }}
                            >
                              {!isEditing ? (
                                content.contact.address?.url ? (
                                  <a
                                    href={content.contact.address.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-white font-medium underline"
                                  >
                                    {content.contact.address.text}
                                  </a>
                                ) : (
                                  <p className="text-white font-medium">{content.contact.address.text}</p>
                                )
                              ) : (
                                <p className="text-white font-medium">
                                  {content.contact.address?.text || "Click para editar"}
                                </p>
                              )}
                            </EditableElement>
                          </div>
                        </div>


                        {/* Horarios */}
                        <div className="flex items-center">
                          <BuildingIcon />
                          <div className="ml-4">
                            <p className="text-gray-400 text-sm">Horarios</p>
                            <EditableElement type="text" field="content.contact.hours" value={content.contact.hours} title="Horarios de atención">
                              <p className="text-white font-medium">{content.contact.hours}</p>
                            </EditableElement>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick WhatsApp */}
                    <div className="pt-2">
                      {!isEditing ? (
                        <a
                          href={waHrefWithMessage(content.contact.whatsapp, `Hola, quisiera más información sobre sus servicios.`)}
                          target="_blank"
                          rel="noreferrer"
                          data-contact-explicit="1"
                          onClick={() =>
                            emitContact({
                              method: "whatsapp",
                              href: waHrefWithMessage(content.contact.whatsapp, `Hola, quisiera más información sobre sus servicios.`),
                              section: "contact_info",
                              label: "WhatsApp (contacto rápido)"
                            })
                          }
                        >
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">WhatsApp</Button>
                        </a>
                      ) : (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" disabled>WhatsApp</Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-black py-16 border-t border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
                {/* Fila principal: Nombre + Contacto */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-12 w-full mb-12">
                  {/* Nombre y descripción */}
                  <div className="max-w-md">
                    <EditableElement type="text" field="name" value={content.name} title="Nombre de la firma">
                      <h3 className="text-2xl font-bold mb-4">{content.name}</h3>
                    </EditableElement>
                    <EditableElement type="text" field="description" value={data.description} title="Descripción de la firma">
                      <p className="text-gray-400 mb-6">{data.description}</p>
                    </EditableElement>
                    <EditableElement type="text" field="content.footer.collegeInfo" value={content.footer.collegeInfo} title="Información de colegiación">
                      <p className="text-gray-500 text-sm">{content.footer.collegeInfo}</p>
                    </EditableElement>
                  </div>

                  {/* Contacto rápido */}
                  <div>
                    <h4 className="font-semibold mb-4">Contacto Rápido</h4>
                    <div className="space-y-3 text-gray-400 text-sm">
                      {/* WhatsApp */}
                      {!isEditing ? (
                        <a
                          href={waHrefWithMessage(contact?.whatsapp, `Hola, quisiera hacer una consulta.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-white font-medium underline hover:text-gray-300"
                          data-contact-explicit="1"
                          onClick={() =>
                            emitContact({
                              method: "whatsapp",
                              href: waHrefWithMessage(contact?.whatsapp, `Hola, quisiera hacer una consulta.`),
                              section: "footer",
                              label: "WhatsApp (footer)"
                            })
                          }
                        >
                          {content.contact.whatsapp}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{content.contact.whatsapp}</p>
                      )}

                      {/* Teléfono */}
                      {!isEditing ? (
                        <a
                          href={telHref(content.contact.phone)}
                          className="block text-white font-medium underline hover:text-gray-300"
                          data-contact-explicit="1"
                          onClick={() =>
                            emitContact({
                              method: "tel",
                              href: telHref(content.contact.phone),
                              section: "footer",
                              label: "Llamar (footer)"
                            })
                          }
                        >
                          {content.contact.phone}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{content.contact.phone}</p>
                      )}

                      {/* Email */}
                      {!isEditing ? (
                        <a
                          href={mailHref(content.contact.email, content?.hero?.title || data?.name)}
                          className="block text-white font-medium underline hover:text-gray-300"
                          data-contact-explicit="1"
                          onClick={() =>
                            emitContact({
                              method: "email",
                              href: mailHref(content.contact.email, content?.hero?.title || data?.name),
                              section: "footer",
                              label: "Email (footer)"
                            })
                          }
                        >
                          {content.contact.email}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{content.contact.email}</p>
                      )}
                    </div>
                  </div>
                </div>

                <Separator className="bg-gray-800 mb-8 w-full" />

                {/* Derechos reservados */}
                <div className="text-gray-400 text-sm">
                  <p>© 2025 {content.name}. Todos los derechos reservados.</p>
                </div>
              </div>
            </div>
          </footer>

          {/* Edit Modal */}
          <EditModal
            isOpen={editModal.isOpen}
            onClose={() => setEditModal({ isOpen: false, type: "", field: "", value: "", title: "" })}
            onSave={handleSave}
            type={editModal.type as any}
            value={editModal.value}
            title={editModal.title}
            listSchema={editModal.listSchema}
            transformIn={editModal.transformIn}
            transformOut={editModal.transformOut}
            objectSchema={editModal.objectSchema}
            imageMode="id"
            imageValueToUrl={toImgUrl}
            onUploadImage={uploadImageFromBlueprint}
          />
        </div>
    
    </PageShell>
  )
}
