"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EditModal } from "@/components/ui/edit-modal"
import { ProtectedPage } from "../protected-page"

// Icons
const ScaleIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-5v.01M12 2l-6 2v.01M18 4v.01"
    />
  </svg>
)

const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M12 8v4l3 3M12 22a10 10 0 110-20 10 10 0 010 20z" />
  </svg>
)

const GavelIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
    />
  </svg>
)

const ShieldIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
)

const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
)

const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const MapPinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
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
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
)

const PlusIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

const TrashIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
)

function normalizePhoneForWhatsApp(input?: string) {
  if (!input) return ""
  // wa.me requiere solo dígitos (sin + ni espacios)
  return String(input).replace(/\D/g, "")
}

function buildWhatsAppLink(phoneRaw?: string, text?: string) {
  const phone = normalizePhoneForWhatsApp(phoneRaw)
  if (!phone) return ""
  const query = text ? `?text=${encodeURIComponent(text)}` : ""
  return `https://wa.me/${phone}${query}`
}

function buildMailto(email?: string, subject?: string, body?: string) {
  if (!email) return ""
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (body) params.set("body", body)
  const qs = params.toString()
  return `mailto:${email}${qs ? `?${qs}` : ""}`
}

type LawyerData = {
  blueprint: "lawyer-v1"
  name?: string
  description?: string
  content?: Record<string, any>
}

interface LawyerV1Props {
  site: { template: string; status?: "draft" | "published" | "paused"; data: LawyerData }
  isEditing?: boolean
  onUpdate?: (updates: LawyerData) => void
  onContactEvent?: (payload: Record<string, any>) => void
}

const genId = () => Math.random().toString(36).slice(2, 10)

function MapEmbed({
  src,
  title = "Mapa",
  editable = false, // <- nuevo
}: { src?: string; title?: string; editable?: boolean }) {
  if (!src) return null;

  return (
    <div
      className="
        relative w-full overflow-hidden rounded-lg bg-gray-800
        aspect-[16/9] sm:aspect-[4/3] lg:aspect-[16/9]
        max-h-[70vh] min-h-[220px]
      "
    >
      <iframe
        title={title}
        src={src}
        className={`absolute inset-0 h-full w-full block ${editable ? "pointer-events-none" : ""}`}
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export function LawyerV1Template({ site, isEditing = false, onUpdate, onContactEvent }: LawyerV1Props) {
  const [editModal, setEditModal] = useState<{
    isOpen: boolean
    type: string
    field: string
    value: any
    title: string
    listSchema?: {
      fields: { key: string; label: string; type?: "text" | "textarea" | "number" | "stringList" }[]
      addLabel?: string
    }
    transformIn?: (value: any) => any[]
    transformOut?: (items: any[]) => any
    objectSchema?: { fields: { key: string; label: string; type?: "text" | "textarea" }[] } // 👈 NUEVO
  }>({
    isOpen: false,
    type: "",
    field: "",
    value: "",
    title: "",
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  const [isSaving, setIsSaving] = useState(false)

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    privacy: false,
  })

  const [errors, setErrors] = useState<Partial<Record<
    "name" | "phone" | "email" | "subject" | "message" | "privacy" | "whatsapp",
    string
  >>>({})

  const setField =
    (k: keyof typeof form) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm((s) => ({ ...s, [k]: e.target.value }))

  const setPrivacy = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((s) => ({ ...s, privacy: e.target.checked }))

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i

  // Lee la base desde env y quita slashes finales
  const IMG_BASE = (process.env.NEXT_PUBLIC_SERVER_IMAGES_URL || "").replace(/\/+$/, "");

  // Si recibimos un id => compone la URL; si ya es URL absoluta, la deja igual (retrocompat)
  const toImgUrl = (value?: string) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `${IMG_BASE}/${value}`;
  };

  /** ⬇️ Nuevo: uploader que sube a tu API y devuelve { id } */
  const uploadImageFromBlueprint = async (file: File): Promise<{ id: string; url?: string }> => {
    const form = new FormData();
    form.append("file", file);
    form.append("convert_webp", "true");

    const res = await fetch(`${IMG_BASE}/upload-image/`, {
      method: "POST",
      body: form,
      // 👉 descomenta lo que aplique a tu backend:
      //credentials: "include", // si usas cookie de sesión
      // headers: { Authorization: `Bearer ${token}` }, // si usas Bearer
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Upload failed (${res.status}): ${text || "sin detalle"}`);
    }

    const json = await res.json().catch(() => ({} as any));
    if (!json?.id) throw new Error("La API no devolvió 'id'");

    return { id: json.id, url: `${IMG_BASE}/${json.id}` };
  };

  const data = (site?.data ?? { blueprint: "lawyer-v1" }) as LawyerData

  // aliases seguros
  const content = data?.content ?? {}
  const hero = content?.hero ?? {}
  const profile = content?.profile ?? {}
  const services = content?.services ?? {}
  const testimonials = content?.testimonials ?? {}
  const awards = content?.awards ?? {}
  const contact = content?.contact ?? {}
  const legal = content?.legal ?? {}


// --- Alternativa jurídica fija para Biografía ---
const JURIDICO_BIO_ALT =
  "Con más de quince años de ejercicio profesional en el foro, brindo asesoramiento y patrocinio jurídico integral —preventivo y contencioso—, mediante estrategias a medida orientadas a la mitigación de riesgos y a la obtención de resultados eficaces.";

// Modo de biografía persistente (auto | original | juridico | descripcion)
type BioMode = "auto" | "original" | "juridico" | "descripcion";
const bioMode: BioMode = (content?.profile?.bioMode as BioMode) || "auto";

// Helpers para construir el texto a mostrar
const bioPrimary = (content?.profile?.biography ?? "").trim();
const bioFromDescription = (data?.description ?? "").trim();

const computeBio = (): string => {
  switch (bioMode) {
    case "original":
      return bioPrimary || (isEditing ? "(Sin biografía aún)" : "");
    case "juridico":
      return JURIDICO_BIO_ALT;
    case "descripcion":
      return bioFromDescription || (isEditing ? "(Sin descripción breve aún)" : "");
    case "auto":
    default:
      return bioPrimary || JURIDICO_BIO_ALT || bioFromDescription ||
        (isEditing ? "Haz clic para escribir tu biografía." : "Pronto agregaremos la biografía.");
  }
};
const bioDisplay = computeBio();

const setBioMode = (mode: BioMode) => {
  if (!onUpdate) return;
  const updates: LawyerData = structuredClone(data ?? { blueprint: "lawyer-v1", content: {} });
  updates.content = updates.content || {};
  updates.content.profile = { ...(updates.content.profile || {}), bioMode: mode };
  onUpdate(updates);
};


  const handleCTAWhatsApp = () => {
    if (isEditing) return
    const phone = contact?.whatsapp
    const msg = `Hola ${hero?.title ?? data?.name ?? ""}, me gustaría agendar una consulta.`
    const url = buildWhatsAppLink(phone, msg)
    if (!url) return console.warn("WhatsApp no configurado")
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleCTAEmail = () => {
    if (isEditing) return
    const email = contact?.email
    const subject = `Consulta legal para ${hero?.title ?? data?.name ?? ""}`
    const body = `Hola,\n\nMe gustaría consultar sobre un tema legal.\n\nGracias.`
    const url = buildMailto(email, subject, body)
    if (!url) return console.warn("Email no configurado")
    window.location.href = url
  }

  const getEl = <T extends HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(id: string) =>
    document.getElementById(id) as T | null

  function readFormFromDom() {
    const name = getEl<HTMLInputElement>('contact-name')?.value?.trim() ?? ''
    const phone = getEl<HTMLInputElement>('contact-phone')?.value?.trim() ?? ''
    const email = getEl<HTMLInputElement>('contact-email')?.value?.trim() ?? ''
    const subject = getEl<HTMLSelectElement>('contact-subject')?.value?.trim() ?? ''
    const message = getEl<HTMLTextAreaElement>('contact-message')?.value?.trim() ?? ''
    const privacy = !!getEl<HTMLInputElement>('contact-privacy')?.checked
    return { name, phone, email, subject, message, privacy }
  }

  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
  const phoneDigits = (v: string) => v.replace(/[^\d]/g, '')

  function validateValues(v: ReturnType<typeof readFormFromDom>) {
    const e: Record<string, string> = {}

    if (!v.name) e.name = "Requerido"
    if (!v.phone && !v.email) {
      e.phone = "Indica teléfono o email"
      e.email = "Indica teléfono o email"
    }
    if (v.email && !emailOk(v.email)) e.email = "Email inválido"
    if (v.phone && phoneDigits(v.phone).length > 0 && phoneDigits(v.phone).length < 6)
      e.phone = "Teléfono inválido"

    if (!v.subject) e.subject = "Selecciona un área o indica un asunto"
    if (!v.message) e.message = "Requerido"
    if (!v.privacy) e.privacy = "Debes aceptar la política de privacidad"

    if (!normalizePhoneForWhatsApp(contact?.whatsapp))
      e.whatsapp = "WhatsApp del despacho no está configurado"

    return { ok: Object.keys(e).length === 0, errors: e }
  }

  function buildWaMessageFrom(v: ReturnType<typeof readFormFromDom>) {
    const nombre = hero?.title || data?.name || "el abogado"
    return (
      `Consulta desde el sitio web de ${nombre}

Nombre: ${v.name || "-"}
Email: ${v.email || "-"}
Teléfono: ${v.phone || "-"}
Asunto/Área: ${v.subject || "-"}
Mensaje:
${v.message || "-"}

He leído y acepto la política de privacidad: ${v.privacy ? "Sí" : "No"}`
    )
  }

  // Para enfocar el primer campo con error (mapea key -> id real)
  const FIELD_ID_BY_KEY: Record<string, string> = {
    name: "contact-name",
    phone: "contact-phone",
    email: "contact-email",
    subject: "contact-subject",
    message: "contact-message",
    privacy: "contact-privacy",
  }

  const handleFormSubmitToWhatsApp = () => {
    if (isEditing) return

    const values = readFormFromDom()
    const { ok, errors: e } = validateValues(values)
    setErrors(e)

    if (!ok) {
      const firstKey = Object.keys(e)[0]
      const firstId = firstKey ? FIELD_ID_BY_KEY[firstKey] : undefined
      if (firstId) {
        requestAnimationFrame(() => {
          const el = document.getElementById(firstId) as HTMLElement | null
          el?.focus()
          el?.scrollIntoView({ behavior: "smooth", block: "center" })
        })
      }
      return
    }

    const msg = buildWaMessageFrom(values)
    const href = buildWhatsAppLink(contact?.whatsapp, msg)
    if (!href) {
      setErrors({ whatsapp: "WhatsApp del despacho no está configurado" })
      return
    }

    onContactEvent?.({
      method: "whatsapp",
      href,
      section: "contact_form",
      label: "Enviar consulta por WhatsApp",
      source: "explicit",
      blueprint: site?.template,
    })

    window.open(href, "_blank", "noopener,noreferrer")
  }

  const openEditModal = (
    type: string,
    field: string,
    value: any,
    title: string,
    extra?: {
      listSchema?: { fields: { key: string; label: string; type?: "text" | "textarea" | "number" | "stringList"; placeholder?: string }[]; addLabel?: string }
      transformIn?: (value: any) => any[]
      transformOut?: (items: any[]) => any
      objectSchema?: { fields: { key: string; label: string; type?: "text" | "textarea" }[] } // 👈 NUEVO
    }
  ) => {
    setEditModal({ isOpen: true, type, field, value, title, ...extra })
  }

  const handleSave = async (newValue: any) => {
    if (!onUpdate) return
    setIsSaving(true)
    try {
      const valueToSave =
        editModal.type === "list" && editModal.transformOut
          ? editModal.transformOut(newValue)
          : newValue

      // clona data actual o crea base mínima
      const updates: LawyerData = structuredClone(data ?? { blueprint: "lawyer-v1", content: {} })
      const path = editModal.field.split(".")
      let curr: any = updates

      for (let i = 0; i < path.length - 1; i++) {
        const key = path[i]
        if (curr[key] == null || typeof curr[key] !== "object") curr[key] = {}
        curr = curr[key]
      }
      curr[path[path.length - 1]] = valueToSave

      onUpdate(updates)
      setEditModal({ isOpen: false, type: "", field: "", value: "", title: "" })
    } finally {
      setIsSaving(false)
    }
  }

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
    listSchema?: { fields: { key: string; label: string; type?: "text" | "textarea" | "number" | "stringList"; placeholder?: string }[]; addLabel?: string }
    transformIn?: (value: any) => any[]
    transformOut?: (items: any[]) => any
    objectSchema?: { fields: { key: string; label: string; type?: "text" | "textarea" }[] }
  }
}) => {
  if (!isEditing) return <div className={className}>{children}</div>

  const handleOpen = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // si ya está abierto, no vuelvas a abrir
    if (editModal.isOpen) return
    openEditModal(type, field, value, title, extras)
  }

  return (
    <div
      className={`${className} relative group cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2 transition-colors`}
      onClick={handleOpen}
    >
      {children}
      <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-gray-900 text-white p-1 rounded shadow-lg">
          <EditIcon />
        </div>
      </div>
    </div>
  )
}


  const contactEvt = (payload: Record<string, any>) => {
    if (isEditing) return
    // si tu objeto site trae template/nickname, el blueprint ya lo manda desde la página,
    // aquí solo pasamos información del botón/lugar
    onContactEvent?.(payload)
  }
  const PageShell = ({ children }: { children: React.ReactNode }) =>
    isEditing ? <ProtectedPage>{children}</ProtectedPage> : <>{children}</>

  return (
    <PageShell>
      
        <div className="min-h-screen bg-black text-white">
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <div className="mb-8">
                  <EditableElement
                    type="image"
                    field="content.hero.profileImage"
                    value={content.hero.profileImage}
                    title="Foto de perfil"
                    className="inline-block"
                  >
                    <img
                      src={
                        // usa ID si existe; si tu data vieja trae profileImage (URL), igual funciona
                        toImgUrl(content.hero.profileImage || content.hero.profileImage)
                      }
                      alt="Foto profesional"
                      className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto border-4 border-white/20 shadow-2xl object-cover"
                    />
                  </EditableElement>
                </div>

                <EditableElement
                  type="text"
                  field="content.hero.title"
                  value={content.hero.title}
                  title="Nombre completo"
                >
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white">{content.hero.title}</h1>
                </EditableElement>

                <EditableElement
                  type="text"
                  field="content.hero.subtitle"
                  value={content.hero.subtitle}
                  title="Especialidad"
                >
                  <p className="text-xl sm:text-2xl text-gray-300 mb-6">{content.hero.subtitle}</p>
                </EditableElement>

                <EditableElement type="text" field="content.hero.slogan" value={content.hero.slogan} title="Eslogan">
                  <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">{content.hero.slogan}</p>
                </EditableElement>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  {/* CTA WhatsApp */}
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold w-full sm:w-auto"
                    onClick={() => {
                      contactEvt({ button: "hero_whatsapp", method: "whatsapp" })
                      handleCTAWhatsApp()
                    }}
                  >
                    <PhoneIcon />
                    <EditableElement
                      type="text"
                      field="content.hero.ctaText"
                      value={content.hero.ctaText}
                      title="Texto del botón principal"
                      className="ml-2"
                    >
                      {content.hero.ctaText}
                    </EditableElement>
                  </Button>

                  {/* CTA Email */}
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg w-full sm:w-auto bg-transparent"
                    onClick={() => {
                      contactEvt({ button: "hero_email", method: "email" })
                      handleCTAEmail()
                    }}
                  >
                    <MailIcon />
                    <EditableElement
                      type="text"
                      field="content.hero.ctaEmailText"
                      value={content.hero.ctaEmailText}
                      title="Texto del botón de contacto"
                      className="ml-2"
                    >
                      {content.hero.ctaEmailText}
                    </EditableElement>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Profile Section */}
          <section className="py-16 sm:py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement
                  type="text"
                  field="content.profile.title"
                  value={content.profile.title}
                  title="Título de la sección"
                >
                  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{content.profile.title}</h2>
                </EditableElement>

                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 flex items-center">
                      <ScaleIcon />
                      <EditableElement
                        type="text"
                        field="content.profile.headings.biography"
                        value={content.profile.headings?.biography}
                        title="Título: Biografía"
                        className="ml-3"
                      >
                        {content.profile.headings?.biography}
                      </EditableElement>
                    </h3>
                    {isEditing && (
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-gray-400">Modo biografía:</span>
                        {([
                          { key: "auto", label: "Auto" },
                          { key: "original", label: "Original" },
                          { key: "juridico", label: "Jurídico" },
                          { key: "descripcion", label: "Descripción" },
                        ] as { key: BioMode; label: string }[]).map((opt) => (
                          <Button
                            key={opt.key}
                            variant={bioMode === opt.key ? "default" : "outline"}
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation(); // evita abrir el modal al clickear
                              setBioMode(opt.key);
                            }}
                          >
                            {opt.label}
                          </Button>
                        ))}
                      </div>
                    )}

                    <EditableElement
                      type="textarea"
                      field="content.profile.biography"
                      value={content.profile.biography}
                      title="Biografía profesional"
                    >
                      <div>
                        <p className="text-gray-300 text-lg leading-relaxed">{bioDisplay}</p>

                        {/* Pista en edición si no se muestra la original */}
                        {isEditing && (bioMode !== "original" || !bioPrimary) && (
                          <div className="mt-2 inline-flex items-center gap-2">
                            <span className="text-xs text-gray-400">
                              {bioMode === "juridico" && "(Mostrando versión jurídica)"}
                              {bioMode === "descripcion" && "(Mostrando descripción breve)"}
                              {bioMode === "auto" && !bioPrimary && "(Mostrando alternativo automáticamente)"}
                            </span>
                          </div>
                        )}
                      </div>
                    </EditableElement>



                    <div className="mt-8">
                      <EditableElement
                        type="text"
                        field="content.profile.headings.membership"
                        value={content.profile.headings?.membership}
                        title="Título: Colegiación"
                      >
                        <h4 className="text-xl font-semibold mb-4">
                          {content.profile.headings?.membership}
                        </h4>
                      </EditableElement>
                      <div className="bg-gray-800 p-4 rounded-lg">
                        <EditableElement
                          type="text"
                          field="content.profile.membership.college"
                          value={content.profile.membership.college}
                          title="Colegio de abogados"
                        >
                          <p className="text-gray-300">{content.profile.membership.college}</p>
                        </EditableElement>
                        <EditableElement
                          type="text"
                          field="content.profile.membership.number"
                          value={content.profile.membership.number}
                          title="Número de colegiado"
                        >
                          <p className="text-gray-400">Número: {content.profile.membership.number}</p>
                        </EditableElement>
                        <EditableElement
                          type="text"
                          field="content.profile.membership.since"
                          value={content.profile.membership.since}
                          title="Año de colegiación"
                        >
                          <p className="text-gray-400">Desde: {content.profile.membership.since}</p>
                        </EditableElement>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-semibold mb-6 flex items-center">
                        <GavelIcon />
                        <EditableElement
                          type="text"
                          field="content.profile.headings.education"
                          value={content.profile.headings?.education}
                          title="Título: Formación Académica"
                          className="ml-3"
                        >
                          {content.profile.headings?.education}
                        </EditableElement>
                      </h3>
                      {/* Formación Académica */}
                      <div
                        className={isEditing ? "cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2" : ""}
                        onClick={() =>
                          isEditing &&
                          openEditModal(
                            "list",
                            "content.profile.education",
                            content.profile.education,        // <-- usa el array original
                            "Formación académica",
                            {
                              // el modal renderiza estos campos por item
                              listSchema: {
                                addLabel: "Agregar formación",
                                fields: [
                                  { key: "degree", label: "Título/Grado" },
                                  { key: "institution", label: "Institución" },
                                  { key: "year", label: "Año", placeholder: "2012" },
                                ],
                              },
                              // Como el shape interno YA tiene degree/institution/year,
                              // no necesitamos transforms: el modal editará esas keys tal cual.
                            }
                          )
                        }
                      >
                        <div className="space-y-4">
                          {(profile.education ?? []).map((edu, index) => (
                            <div key={index} className="bg-gray-800 p-4 rounded-lg">
                              <h4 className="font-semibold text-white">{edu.degree}</h4>
                              <p className="text-gray-300">{edu.institution}</p>
                              <p className="text-gray-400 text-sm">{edu.year}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold mb-6 flex items-center">
                        <ShieldIcon />
                        <EditableElement
                          type="text"
                          field="content.profile.headings.certifications"
                          value={content.profile.headings?.certifications}
                          title="Título: Certificaciones"
                          className="ml-3"
                        >
                          {content.profile.headings?.certifications}
                        </EditableElement>
                      </h3>
                      {/* Certificaciones */}
                      <div
                        className={isEditing ? "cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2" : ""}
                        onClick={() =>
                          isEditing &&
                          openEditModal(
                            "list",
                            "content.profile.certifications",
                            content.profile.certifications,  // array original
                            "Certificaciones",
                            {
                              listSchema: {
                                addLabel: "Agregar certificación",
                                fields: [
                                  { key: "name", label: "Certificación" },
                                  { key: "institution", label: "Institución" },
                                  { key: "year", label: "Año", placeholder: "2018" },
                                ],
                              },
                              // Sin transforms: tu shape ya es {name, institution, year}
                            }
                          )
                        }
                      >
                        <div className="space-y-4">
                          {(profile.certifications ?? []).map((cert, index) => (
                            <div key={index} className="bg-gray-800 p-4 rounded-lg">
                              <h4 className="font-semibold text-white">{cert.name}</h4>
                              <p className="text-gray-300">{cert.institution}</p>
                              <p className="text-gray-400 text-sm">{cert.year}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section className="py-16 sm:py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement
                  type="text"
                  field="content.services.title"
                  value={content.services.title}
                  title="Título de servicios"
                >
                  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{content.services.title}</h2>
                </EditableElement>
                {/* Categorías de servicios */}
                <div
                  className={isEditing ? "cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2" : ""}
                  onClick={() =>
                    isEditing &&
                    openEditModal(
                      "list",
                      "content.services.categories",
                      content.services.categories,
                      "Categorías de servicios",
                      {
                        listSchema: {
                          addLabel: "Agregar categoría",
                          fields: [
                            { key: "title", label: "Título" },
                            { key: "description", label: "Descripción", type: "textarea" },
                            { key: "scopeTitle", label: "Título de alcances" },
                            { key: "scope", label: "Alcances", type: "stringList", placeholder: "Añade un alcance" },
                          ],
                        },
                        // shape ya coincide, no necesitamos transforms
                      }
                    )
                  }
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {(services.categories ?? []).map((category) => (
                      <Card key={category.id} className="bg-gray-900 border-gray-700 hover:border-gray-600 transition-colors">
                        <CardHeader>
                          <CardTitle className="text-white text-xl">{category.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-300 mb-4">{category.description}</p>
                          <div className="space-y-2">
                            <h4 className="font-semibold text-white text-sm">
                              {category.scopeTitle || "Alcances"}
                            </h4>
                            <ul className="text-gray-400 text-sm space-y-1">
                              {(category?.scope || []).map((item: string, index: number) => (
                                <li key={index} className="flex items-start">
                                  <span className="text-white mr-2">•</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section className="py-16 sm:py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement type="text" field="content.testimonials.title" value={testimonials.title} title="Título de testimonios">
                  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{testimonials.title || ""}</h2>
                </EditableElement>

                <div
                  className={isEditing ? "cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2" : ""}
                  onClick={() =>
                    isEditing &&
                    openEditModal(
                      "list",
                      "content.testimonials.items",
                      testimonials.items,
                      "Testimonios de clientes",
                      {
                        listSchema: {
                          addLabel: "Agregar testimonio",
                          fields: [
                            { key: "name", label: "Nombre del cliente" },
                            { key: "case", label: "Caso" },
                            { key: "testimonial", label: "Testimonio", type: "textarea", placeholder: "Escribe el testimonio…" },
                            { key: "rating", label: "Calificación (1-5)", type: "number", min: 1, max: 5, step: 1 },
                          ],
                        },
                        transformOut: (items: any[]) =>
                          (items ?? []).map((i) => ({
                            id: i.id ?? genId(),
                            name: String(i.name || "").trim(),
                            case: String(i.case || "").trim(),
                            testimonial: String(i.testimonial || "").trim(),
                            rating: Math.min(5, Math.max(1, Number(i.rating ?? 5))),
                          })),
                      }
                    )
                  }
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {(testimonials.items ?? []).map((t: any) => (
                      <Card key={t?.id ?? genId()} className="bg-gray-800 border-gray-700">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            {[...Array(Number(t?.rating) || 0)].map((_, i) => (<StarIcon key={i} className="text-yellow-400" />))}
                          </div>
                          <p className="text-gray-300 mb-4 italic">"{t?.testimonial || ""}"</p>
                          <div>
                            <p className="font-semibold text-white">{t?.name || ""}</p>
                            <p className="text-gray-400 text-sm">{t?.case || ""}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Awards Section */}
          <section className="py-16 sm:py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement type="text" field="content.awards.title" value={awards.title} title="Título de reconocimientos">
                  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{awards.title || ""}</h2>
                </EditableElement>

                <div
                  className={isEditing ? "cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2" : ""}
                  onClick={() =>
                    isEditing &&
                    openEditModal(
                      "list",
                      "content.awards.items",
                      awards.items,
                      "Reconocimientos",
                      {
                        listSchema: {
                          addLabel: "Agregar reconocimiento",
                          fields: [
                            { key: "image", label: "Imagen", type: "image" },
                            { key: "title", label: "Título" },
                            { key: "year", label: "Año", placeholder: "2025" },
                            { key: "description", label: "Descripción", type: "textarea" },
                          ],
                        },
                        transformOut: (items: any[]) =>
                          (items ?? []).map((i) => ({
                            id: i.id ?? genId(),
                            image: String(i.image || "").trim(),
                            title: String(i.title || "").trim(),
                            year: String(i.year || "").trim(),
                            description: String(i.description || "").trim(),
                          })),
                      }
                    )
                  }
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {(awards.items ?? []).map((award: any) => (
                      <Card key={award?.id ?? genId()} className="bg-gray-900 border-gray-700 overflow-hidden">
                        <div className="aspect-video bg-gray-800 relative">
                          <img src={toImgUrl(award?.image)} alt={award?.title || ""} className="w-full h-full object-cover" />
                        </div>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-semibold text-white">{award?.title || ""}</h3>
                            <Badge variant="secondary" className="bg-gray-700 text-gray-300">{award?.year || ""}</Badge>
                          </div>
                          <p className="text-gray-300">{award?.description || ""}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-16 sm:py-20 bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto">
                <EditableElement
                  type="text"
                  field="content.contact.title"
                  value={content.contact.title}
                  title="Título de contacto"
                >
                  <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{content.contact.title}</h2>
                </EditableElement>

                <div className="grid lg:grid-cols-2 gap-12">
                  {/* Contact Form */}
                  <div>
                    <Card className="bg-gray-800 border-gray-700">
                      <CardHeader>
                        <CardTitle className="text-white text-2xl">Formulario de Consulta</CardTitle>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        {/* Nombre + Teléfono */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              {content?.contact?.formFields?.name ?? "Nombre completo"}
                            </label>
                            <input
                              type="text"
                              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white"
                              placeholder={content?.contact?.formFields?.name ?? "Tu nombre completo"}
                              id="contact-name"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                              {content?.contact?.formFields?.phone ?? "Teléfono"}
                            </label>
                            <input
                              type="tel"
                              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white"
                              placeholder={content?.contact?.formFields?.phone ?? "Tu teléfono"}
                              id="contact-phone"
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            {content?.contact?.formFields?.email ?? "Correo electrónico"}
                          </label>
                          <input
                            type="email"
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white"
                            placeholder={content?.contact?.formFields?.email ?? "tu@email.com"}
                            id="contact-email"
                          />
                        </div>

                        {/* Asunto / Área (desde servicios) */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            {content?.contact?.formFields?.subject ?? "Asunto / Área"}
                          </label>
                          <select
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white"
                            id="contact-subject"
                          >
                            <option value="">
                              {(services?.categories?.length ?? 0) > 0 ? "Seleccione un servicio" : "Seleccione un área"}
                            </option>
                            {(services?.categories ?? []).map((c: any) => (
                              <option key={c?.id ?? c?.title}>{c?.title}</option>
                            ))}
                            <option>Otro</option>
                          </select>
                        </div>

                        {/* Mensaje */}
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            {content?.contact?.formFields?.message ?? "Mensaje"}
                          </label>
                          <textarea
                            rows={5}
                            className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white"
                            placeholder={content?.contact?.formFields?.message ?? "Describe brevemente tu caso…"}
                            id="contact-message"
                          ></textarea>
                        </div>

                        {/* Privacidad */}
                        <div className="flex items-start">
                          <input type="checkbox" className="mt-1 mr-3" id="contact-privacy" />
                          <label htmlFor="contact-privacy" className="text-sm text-gray-300">
                            {content?.contact?.formFields?.privacy ?? "Acepto la política de privacidad"}
                          </label>
                        </div>

                        {/* Botón de envío */}
                        {!isEditing ? (
                          <Button
                            className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold"
                            onClick={() => handleFormSubmitToWhatsApp()}
                          >
                            Enviar consulta
                          </Button>
                        ) : (
                          <Button
                            className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold"
                            disabled
                          >
                            Enviar consulta
                          </Button>
                        )}

                        {/* Errores (si existen) */}
                        {Object.keys(errors ?? {}).length > 0 && (
                          <div className="mt-3 text-sm text-red-400 space-y-1">
                            {errors.name && <div>• Nombre: {errors.name}</div>}
                            {errors.email && <div>• Email: {errors.email}</div>}
                            {errors.phone && <div>• Teléfono: {errors.phone}</div>}
                            {errors.subject && <div>• Asunto: {errors.subject}</div>}
                            {errors.message && <div>• Mensaje: {errors.message}</div>}
                            {errors.privacy && <div>• {errors.privacy}</div>}
                            {errors.whatsapp && <div>• {errors.whatsapp}</div>}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-semibold mb-6">Información de Contacto</h3>
                      <div className="space-y-4">
                        {/* WhatsApp */}
                        <div className="flex items-center">
                          <PhoneIcon />
                          <EditableElement
                            type="text"
                            field="content.contact.whatsapp"
                            value={content.contact.whatsapp}
                            title="Teléfono WhatsApp"
                            className="ml-3"
                          >
                            {!isEditing ? (
                              <a
                                data-contact-explicit="1"
                                href={buildWhatsAppLink(content.contact.whatsapp, `Hola ${content.hero.title}, me gustaría agendar una consulta.`)}
                                target="_blank"
                                rel="noreferrer"
                                className="text-gray-300 underline"
                                onClick={() => contactEvt({ button: "contact_info_whatsapp", method: "whatsapp" })}
                              >
                                {content.contact.whatsapp || "Configura tu WhatsApp"}
                              </a>
                            ) : (
                              <span className="text-gray-300">{content.contact.whatsapp}</span>
                            )}
                          </EditableElement>
                        </div>

                        <div className="flex items-center">
                          <MailIcon />
                          <EditableElement
                            type="text"
                            field="content.contact.email"
                            value={content.contact.email}
                            title="Email de contacto"
                            className="ml-3"
                          >
                            <a
                              data-contact-explicit="1"
                              href={buildMailto(contact.email, `Consulta legal para ${hero.title || data.name || ""}`)}
                              onClick={() => contactEvt({ button: "contact_info_email", method: "email" })}
                              className="text-gray-300 underline"
                            >
                              {contact.email}
                            </a>
                          </EditableElement>
                        </div>

                        {/* Ubicación: objeto con 2 campos (texto + url) */}
                        <div className="flex items-start">
                          <MapPinIcon />
                          <div className="ml-3">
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
                                  <span className="text-white font-medium">
                                    {content.contact.address?.text || "Ubicación no configurada"}
                                  </span>
                                )
                              ) : (
                                <span className="text-white font-medium">
                                  {content.contact.address?.text || "Click para editar"}
                                </span>
                              )}
                            </EditableElement>
                          </div>
                        </div>

                        {/* Horarios de atención (nuevo) */}
                        <div className="flex items-center">
                          <ClockIcon />
                          <EditableElement
                            type="text"
                            field="content.contact.hours"
                            value={content.contact.hours}
                            title="Horarios de atención"
                            className="ml-3"
                          >
                            <span className="text-gray-300">
                              {content.contact.hours || "Define tus horarios (ej. L-V 9:00–18:00)"}
                            </span>
                          </EditableElement>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-black py-12 border-t border-gray-800">
            {/* Secciones superiores del footer */}
            <div className="grid md:grid-cols-2 gap-8 mb-8 justify-items-center text-center">
              <div>
                <EditableElement type="text" field="name" value={data.name} title="Nombre del abogado">
                  <h3 className="text-xl font-bold mb-4">{data.name}</h3>
                </EditableElement>
                <EditableElement type="text" field="description" value={data.description} title="Descripción breve">
                  <p className="text-gray-400">{data.description}</p>
                </EditableElement>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Honorarios</h4>
                <EditableElement
                  type="text"
                  field="content.legal.fees"
                  value={content.legal.fees}
                  title="Información sobre honorarios"
                >
                  <p className="text-gray-400 text-sm">{content.legal.fees}</p>
                </EditableElement>
              </div>
            </div>

            <Separator className="bg-gray-800 mb-8" />

            {/* Franja inferior */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-gray-400 text-sm text-center">
              <p>© 2025 {data.name}. Todos los derechos reservados.</p>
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
            objectSchema={editModal.objectSchema}
            listSchema={editModal.listSchema}
            transformIn={editModal.transformIn}
            transformOut={editModal.transformOut}
            imageValueToUrl={toImgUrl}
            imageMode="id"                 // guarda solo el id en BD
            onUploadImage={uploadImageFromBlueprint}   // 👈 clave
          />
        </div>
     
    </PageShell>
  )
}
