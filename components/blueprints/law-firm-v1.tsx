"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EditModal } from "@/components/ui/edit-modal"
import type { Site } from "@/lib/simulate-db"
import type { ListField } from "@/components/ui/edit-modal"
import { ProtectedPage } from "../protected-page"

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

interface LawFirmV1Props {
  site: Site
  isEditing?: boolean
  onUpdate?: (updates: Partial<Site["data"]>) => void
}

// Datos por defecto (los mismos que compartiste)
const defaultLawFirmData = {
  blueprint: "law-firm-v1",
  name: "Pérez & Asociados",
  description: "Firma de abogados especializada en derecho corporativo, civil y laboral",
  content: {
    hero: {
      title: "Pérez & Asociados",
      subtitle: "Excelencia jurídica con más de 25 años de experiencia",
      description:
        "Representamos a empresas y particulares en las áreas más complejas del derecho, con un enfoque estratégico y resultados comprobados.",
      ctaPrimary: "Agendar consulta",
      ctaSecondary: "Contactar",
      backgroundImage: "3iKN9vNS9UR1lmin3Anw",
      metrics: [
        { number: "25+", label: "Años de experiencia" },
        { number: "500+", label: "Casos exitosos" },
        { number: "50+", label: "Empresas atendidas" },
      ],
    },
    practiceAreas: {
      title: "Áreas de Práctica",
      subtitle: "Servicios jurídicos especializados para cada necesidad",
      areas: [
        { id: "civil", title: "Derecho Civil", description: "Contratos, responsabilidad civil, propiedad y sucesiones", icon: "scale" },
        { id: "corporativo", title: "Derecho Corporativo", description: "Constitución de empresas, fusiones, adquisiciones y compliance", icon: "building" },
        { id: "laboral", title: "Derecho Laboral", description: "Relaciones laborales, despidos, negociación colectiva", icon: "users" },
        { id: "penal", title: "Derecho Penal", description: "Defensa penal, delitos económicos y procedimientos penales", icon: "shield" },
        { id: "tributario", title: "Derecho Tributario", description: "Planificación fiscal, controversias tributarias y auditorías", icon: "calculator" },
        { id: "familia", title: "Derecho de Familia", description: "Divorcios, custodia, pensiones alimenticias y adopciones", icon: "heart" },
      ],
    },
    industries: {
      title: "Industrias que Atendemos",
      subtitle: "Experiencia sectorial especializada",
      sectors: [
        { id: "banking", name: "Banca y Finanzas", description: "Regulación financiera, compliance bancario, estructuración de productos" },
        { id: "construction", name: "Construcción e Inmobiliario", description: "Contratos de obra, desarrollo inmobiliario, resolución de controversias" },
        { id: "technology", name: "Tecnología", description: "Propiedad intelectual, protección de datos, contratos tecnológicos" },
        { id: "healthcare", name: "Salud", description: "Regulación sanitaria, responsabilidad médica, contratos hospitalarios" },
        { id: "energy", name: "Energía", description: "Proyectos energéticos, regulación del sector, contratos de suministro" },
      ],
    },
    team: {
      title: "Nuestro Equipo",
      subtitle: "Profesionales con experiencia y especialización comprobada",
      members: [
        { id: "1", name: "Dr. Juan Pérez", position: "Socio Fundador", specialty: "Derecho Corporativo y Civil", credentials: "LL.M. Harvard Law School, Cédula: 12345678", image: "945J0Nt7XU8dZtLvT2C4", bio: "Más de 25 años de experiencia en derecho corporativo y civil. Especialista en fusiones y adquisiciones." },
        { id: "2", name: "Dra. María González", position: "Socia", specialty: "Derecho Laboral y Tributario", credentials: "Maestría en Derecho Fiscal, Cédula: 87654321", image: "RO2jW8jAxuqvtvAK3jyQ", bio: "Experta en derecho laboral y tributario con amplia experiencia en controversias fiscales." },
        { id: "3", name: "Lic. Carlos Rodríguez", position: "Asociado Senior", specialty: "Derecho Penal y Procesal", credentials: "Especialización en Derecho Penal, Cédula: 11223344", image: "aQJxdrno1WU6xy4paiYu", bio: "Especialista en derecho penal económico y procedimientos penales complejos." },
      ],
    },
    successCases: {
      title: "Casos de Éxito",
      subtitle: "Resultados que hablan por sí solos",
      cases: [
        { id: "1", title: "Fusión Empresarial Multimillonaria", description: "Asesoría integral en fusión de dos empresas del sector tecnológico por $50M USD", impact: "Ahorro fiscal del 15% y optimización de estructura corporativa", year: "2023" },
        { id: "2", title: "Defensa en Controversia Laboral", description: "Representación exitosa en demanda colectiva de 200 trabajadores", impact: "Reducción del 70% en la demanda inicial y acuerdo satisfactorio", year: "2023" },
        { id: "3", title: "Recuperación de Activos", description: "Recuperación de activos inmobiliarios por $10M USD en proceso civil", impact: "100% de recuperación de activos en tiempo récord", year: "2022" },
      ],
    },
    testimonials: {
      title: "Testimonios de Clientes",
      items: [
        { id: "1", name: "Ana Martínez", company: "CEO, TechCorp", testimonial: "Su asesoría fue fundamental para el crecimiento de nuestra empresa. Profesionalismo excepcional.", rating: 5 },
        { id: "2", name: "Roberto Silva", company: "Director, Constructora Silva", testimonial: "Resolvieron un caso complejo de manera eficiente. Los recomiendo ampliamente.", rating: 5 },
      ],
    },
    recognition: {
      title: "Reconocimientos y Membresías",
      awards: [
        { id: "1", title: "Chambers Latin America 2023", description: "Reconocimiento como firma líder en derecho corporativo", year: "2023" },
        { id: "2", title: "Legal 500 Latin America", description: "Ranking Tier 1 en derecho laboral y tributario", year: "2023" },
      ],
      memberships: [
        "Colegio de Abogados del Estado",
        "International Bar Association (IBA)",
        "Asociación Nacional de Abogados Corporativos",
        "Cámara de Comercio Internacional",
      ],
    },
    clients: {
      title: "Clientes y Alianzas",
      description: "Trabajamos con empresas líderes manteniendo la más estricta confidencialidad",
      logos: [
        { name: "Cliente 1", logo: "LhHk6N5jzqcSekDX9D46" },
        { name: "Cliente 2", logo: "EDxdbNunfLSmhkmePyaM" },
        { name: "Cliente 3", logo: "ckN7IooJsIPpXGzsTEeG" },
      ],
      note: "Algunos nombres de clientes se mantienen confidenciales por acuerdos de privacidad.",
    },
    publications: {
      title: "Publicaciones y Prensa",
      items: [
        { id: "1", title: "Nuevas Regulaciones en Derecho Corporativo 2024", type: "Artículo", publication: "Revista Jurídica Nacional", date: "Enero 2024", url: "#" },
        { id: "2", title: "Entrevista sobre Reforma Laboral", type: "Entrevista", publication: "Canal Legal TV", date: "Diciembre 2023", url: "#" },
      ],
    },
    faq: {
      title: "Preguntas Frecuentes",
      items: [
        { id: "1", question: "¿Cómo se calculan los honorarios?", answer: "Los honorarios se calculan según la complejidad del caso, tiempo estimado y especialización requerida. Ofrecemos presupuestos transparentes antes de iniciar cualquier trabajo." },
        { id: "2", question: "¿Cuánto tiempo toma resolver un caso?", answer: "Los tiempos varían según la naturaleza del caso. En la consulta inicial proporcionamos estimaciones realistas basadas en nuestra experiencia." },
        { id: "3", question: "¿Ofrecen consultas gratuitas?", answer: "Sí, ofrecemos una consulta inicial gratuita de 30 minutos para evaluar su caso y determinar la mejor estrategia legal." },
        { id: "4", question: "¿Trabajan con empresas de otros países?", answer: "Sí, tenemos experiencia en derecho internacional y trabajamos con empresas multinacionales a través de nuestra red de corresponsales." },
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Estamos aquí para ayudarle con sus necesidades legales",
      phone: "+52 55 1234 5678",
      whatsapp: "+52 1234567890",
      email: "contacto@perezasociados.com",
      address: {
        text: "Av. Paseo de la Reforma 250, Piso 15, Col. Juárez, CDMX 06600",
        url: "https://maps.google.com/?q=Av.+Paseo+de+la+Reforma+250+CDMX",
      },
      hours: "Lunes a Viernes: 9:00 - 18:00",
      formFields: {
        name: "Nombre completo",
        company: "Empresa (opcional)",
        email: "Correo electrónico",
        phone: "Teléfono",
        subject: "Área legal de interés",
        message: "Describa su consulta legal",
        privacy: "Acepto el tratamiento de mis datos conforme a la política de privacidad",
      },
    },
    footer: {
      legalNotice: "Aviso Legal",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos de Servicio",
      collegeInfo: "Colegio de Abogados del Estado - Registro: LAW-2024-001",
      disclaimer:
        "La información en este sitio web no constituye asesoría legal. Consulte directamente para obtener asesoría específica.",
      lastUpdated: "Última actualización: Enero 2024",
    },
  },
} as const

// Mapeo de iconos por clave declarada en content.practiceAreas.areas[i].icon
const iconMap: Record<string, React.FC> = {
  scale: ScaleIcon,
  building: BuildingIcon,
  users: UsersIcon,
  shield: ShieldIcon,
  calculator: CalculatorIcon,
  heart: HeartIcon,
}

export function LawFirmV1Template({ site, isEditing = false, onUpdate }: LawFirmV1Props) {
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

  const data = {
    ...defaultLawFirmData,
    content: {
      ...defaultLawFirmData.content,
      hero: { ...defaultLawFirmData.content.hero },
      practiceAreas: { ...defaultLawFirmData.content.practiceAreas },
      industries: { ...defaultLawFirmData.content.industries },
      team: { ...defaultLawFirmData.content.team },
      successCases: { ...defaultLawFirmData.content.successCases },
      testimonials: { ...defaultLawFirmData.content.testimonials },
      recognition: { ...defaultLawFirmData.content.recognition },
      clients: { ...defaultLawFirmData.content.clients },
      publications: { ...defaultLawFirmData.content.publications },
      faq: { ...defaultLawFirmData.content.faq },
      contact: { ...defaultLawFirmData.content.contact },
      footer: { ...defaultLawFirmData.content.footer },
    },
  }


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
      const valueToSave =
        editModal.type === "list" && editModal.transformOut
          ? editModal.transformOut(newValue)
          : newValue

      const fieldPath = editModal.field.split(".")
      const updates = { ...data } as any
      let current = updates
      for (let i = 0; i < fieldPath.length - 1; i++) {
        if (!current[fieldPath[i]]) current[fieldPath[i]] = {}
        current = current[fieldPath[i]]
      }
      current[fieldPath[fieldPath.length - 1]] = valueToSave
      onUpdate(updates)
      setEditModal({ isOpen: false, type: "", field: "", value: "", title: "" })
    } finally {
      setIsSaving(false)
    }
  }

  // Lee la base desde env y quita slashes finales
  const IMG_BASE =
    (process.env.NEXT_PUBLIC_SERVER_IMAGES_URL || "").replace(/\/+$/, "");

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

  // Helpers para links en modo publicado
  const waHref = (phone: string) => `https://wa.me/${phone.replace(/[^\d]/g, "")}`
  const mailHref = (email: string, subject = data.content?.hero?.title || data.name) => `mailto:${email}?subject=${encodeURIComponent(subject)}`

  return (
    <ProtectedPage>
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

              {/* Botón Contactar (email) */}
              {!isEditing ? (
                <a className="inline-flex" href={mailHref(data.content.contact.email)}>
                  <Button className="bg-white text-black hover:bg-gray-200"><MailIcon /><span className="ml-2">Contactar</span></Button>
                </a>
              ) : (
                <Button className="bg-white text-black hover:bg-gray-200" disabled>
                  <MailIcon /><span className="ml-2">Contactar</span>
                </Button>
              )}
            </div>
          </div>
        </header>

        {/* Hero Section con backgroundImage */}
        <section
          className={`relative min-h-screen flex items-center justify-center bg-gray-900 ${isEditing ? "pt-0" : "pt-16"}`}
          style={{
            backgroundImage: data.content.hero.backgroundImage
              ? `url(${toImgUrl(data.content.hero.backgroundImage)})`
              : undefined,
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
              className="absolute inset-0 z-10 group cursor-pointer"
              onClick={() =>
                openEditModal(
                  "image",
                  "content.hero.backgroundImage",
                  data.content.hero.backgroundImage,
                  "Imagen de fondo (hero)"
                )
              }
            >
              {/* Indicador visual al pasar el mouse */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white text-gray-900 p-1 rounded shadow-lg">
                  <EditIcon />
                </div>
              </div>
            </button>
          )}

          {/* Contenido sobre el hotspot (clickeable normalmente) */}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
            <div className="max-w-5xl mx-auto text-center">
              <EditableElement type="text" field="content.hero.title" value={data.content.hero.title} title="Nombre de la firma">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white">{data.content.hero.title}</h1>
              </EditableElement>
              <EditableElement type="text" field="content.hero.subtitle" value={data.content.hero.subtitle} title="Subtítulo principal">
                <p className="text-2xl sm:text-3xl text-gray-300 mb-6">{data.content.hero.subtitle}</p>
              </EditableElement>
              <EditableElement type="textarea" field="content.hero.description" value={data.content.hero.description} title="Descripción principal">
                <p className="text-lg text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">{data.content.hero.description}</p>
              </EditableElement>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                {/* CTA primaria -> WhatsApp */}
                {!isEditing ? (
                  <a href={waHref(data.content.contact.whatsapp)} target="_blank" rel="noreferrer">
                    <Button size="lg" className="bg-green-500 text-black hover:bg-green-400 px-8 py-4 text-lg font-semibold">
                      <PhoneIcon />
                      <EditableElement type="text" field="content.hero.ctaPrimary" value={data.content.hero.ctaPrimary} title="Botón principal" className="ml-2">
                        {data.content.hero.ctaPrimary}
                      </EditableElement>
                    </Button>
                  </a>
                ) : (
                  <Button size="lg" className="bg-white text-black hover:bg-gray-200 px-8 py-4 text-lg font-semibold">
                    <PhoneIcon />
                    <EditableElement type="text" field="content.hero.ctaPrimary" value={data.content.hero.ctaPrimary} title="Botón principal" className="ml-2">
                      {data.content.hero.ctaPrimary}
                    </EditableElement>
                  </Button>
                )}

                {/* CTA secundaria -> Email */}
                {!isEditing ? (
                  <a href={mailHref(data.content.contact.email)}>
                    <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent">
                      <MailIcon />
                      <EditableElement type="text" field="content.hero.ctaSecondary" value={data.content.hero.ctaSecondary} title="Botón secundario" className="ml-2">
                        {data.content.hero.ctaSecondary}
                      </EditableElement>
                    </Button>
                  </a>
                ) : (
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg bg-transparent">
                    <MailIcon />
                    <EditableElement type="text" field="content.hero.ctaSecondary" value={data.content.hero.ctaSecondary} title="Botón secundario" className="ml-2">
                      {data.content.hero.ctaSecondary}
                    </EditableElement>
                  </Button>
                )}
              </div>

              {/* Metrics */}
              <EditableElement
                type="list"
                field="content.hero.metrics"
                value={data.content.hero.metrics}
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
                  {data.content.hero.metrics.map((metric, index) => (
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
                <EditableElement type="text" field="content.practiceAreas.title" value={data.content.practiceAreas.title} title="Título de áreas de práctica">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.practiceAreas.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.practiceAreas.subtitle" value={data.content.practiceAreas.subtitle} title="Subtítulo de áreas de práctica">
                  <p className="text-xl text-gray-400">{data.content.practiceAreas.subtitle}</p>
                </EditableElement>
              </div>

              <EditableElement
                type="list"
                field="content.practiceAreas.areas"
                value={data.content.practiceAreas.areas}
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
                  {data.content.practiceAreas.areas.map((area) => {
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
                <EditableElement type="text" field="content.industries.title" value={data.content.industries.title} title="Título de industrias">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.industries.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.industries.subtitle" value={data.content.industries.subtitle} title="Subtítulo de industrias">
                  <p className="text-xl text-gray-400">{data.content.industries.subtitle}</p>
                </EditableElement>
              </div>

              <EditableElement
                type="list"
                field="content.industries.sectors"
                value={data.content.industries.sectors}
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
                  {data.content.industries.sectors.map((sector) => (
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
                <EditableElement type="text" field="content.team.title" value={data.content.team.title} title="Título del equipo">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.team.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.team.subtitle" value={data.content.team.subtitle} title="Subtítulo del equipo">
                  <p className="text-xl text-gray-400">{data.content.team.subtitle}</p>
                </EditableElement>
              </div>

              <EditableElement
                type="list"
                field="content.team.members"
                value={data.content.team.members}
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
                  {data.content.team.members.map((member) => (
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
                <EditableElement type="text" field="content.successCases.title" value={data.content.successCases.title} title="Título de casos de éxito">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.successCases.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.successCases.subtitle" value={data.content.successCases.subtitle} title="Subtítulo de casos de éxito">
                  <p className="text-xl text-gray-400">{data.content.successCases.subtitle}</p>
                </EditableElement>
              </div>
              <EditableElement
                type="list"
                field="content.successCases.cases"
                value={data.content.successCases.cases}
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
                  {data.content.successCases.cases.map((case_) => (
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
              <EditableElement type="text" field="content.testimonials.title" value={data.content.testimonials.title} title="Título de testimonios">
                <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{data.content.testimonials.title}</h2>
              </EditableElement>

              <EditableElement
                type="list"
                field="content.testimonials.items"
                value={data.content.testimonials.items}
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
                  {data.content.testimonials.items.map((testimonial) => (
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
              <EditableElement type="text" field="content.recognition.title" value={data.content.recognition.title} title="Título de reconocimientos">
                <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{data.content.recognition.title}</h2>
              </EditableElement>

              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-semibold mb-8 text-center">Premios y Rankings</h3>
                  <EditableElement
                    type="list"
                    field="content.recognition.awards"
                    value={data.content.recognition.awards}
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
                      {data.content.recognition.awards.map((award) => (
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
                    value={data.content.recognition.memberships}
                    title="Membresías"
                    extras={{
                      listSchema: { addLabel: "Agregar membresía", fields: [{ key: "value", label: "Membresía" }] },
                      transformIn: (arr: string[]) => (arr || []).map((s) => ({ value: s })),
                      transformOut: (items) => (items || []).map((i: any) => String(i.value || "").trim()).filter(Boolean),
                    }}
                  >
                    <div className="space-y-4">
                      {data.content.recognition.memberships.map((membership, index) => (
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
                <EditableElement type="text" field="content.publications.title" value={data.content.publications.title} title="Título de publicaciones">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.publications.title}</h2>
                </EditableElement>
              </div>

              <EditableElement
                type="list"
                field="content.publications.items"
                value={data.content.publications.items}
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
                  {data.content.publications.items.map((item) => (
                    <Card key={item.id} className="bg-gray-800 border-gray-700">
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-400 mb-2">{item.type} • {item.publication}</p>
                        <p className="text-gray-500 text-sm mb-4">{item.date}</p>
                        {item.url && (
                          <a className="text-white underline" href={item.url} target="_blank" rel="noreferrer">Ver más</a>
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
                <EditableElement type="text" field="content.clients.title" value={data.content.clients.title} title="Título de clientes">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.clients.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.clients.description" value={data.content.clients.description} title="Descripción de clientes">
                  <p className="text-xl text-gray-400">{data.content.clients.description}</p>
                </EditableElement>
              </div>

              <EditableElement
                type="list"
                field="content.clients.logos"
                value={data.content.clients.logos}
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
                  {data.content.clients.logos.map((c, idx) => (
                    <div key={idx} className="flex items-center justify-center p-4 bg-gray-800 rounded-lg border border-gray-700">
                      <img src={toImgUrl(c.logo)} alt={c.name} className="max-h-10 object-contain" />
                    </div>
                  ))}
                </div>
              </EditableElement>

              <EditableElement type="text" field="content.clients.note" value={data.content.clients.note} title="Nota de confidencialidad">
                <p className="text-sm text-gray-500 mt-6 text-center">{data.content.clients.note}</p>
              </EditableElement>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-black">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <EditableElement type="text" field="content.faq.title" value={data.content.faq.title} title="Título de FAQ">
                <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16">{data.content.faq.title}</h2>
              </EditableElement>

              <EditableElement
                type="list"
                field="content.faq.items"
                value={data.content.faq.items}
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
                  {data.content.faq.items.map((faq) => (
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
                <EditableElement type="text" field="content.contact.title" value={data.content.contact.title} title="Título de contacto">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">{data.content.contact.title}</h2>
                </EditableElement>
                <EditableElement type="text" field="content.contact.subtitle" value={data.content.contact.subtitle} title="Subtítulo de contacto">
                  <p className="text-xl text-gray-400">{data.content.contact.subtitle}</p>
                </EditableElement>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form (usa labels del formFields) */}
                <div>
                  <Card className="bg-gray-800 border-gray-700">
                    <CardHeader>
                      <CardTitle className="text-white text-2xl">Formulario de Consulta</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.name}</label>
                          <input type="text" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={data.content.contact.formFields.name} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.company}</label>
                          <input type="text" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={data.content.contact.formFields.company} />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.email}</label>
                          <input type="email" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={data.content.contact.formFields.email} />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.phone}</label>
                          <input type="tel" className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={data.content.contact.formFields.phone} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.subject}</label>
                        <select className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white">
                          <option>Seleccione un área</option>
                          {data.content.practiceAreas.areas.map(a => (<option key={a.id}>{a.title}</option>))}
                          <option>Otro</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">{data.content.contact.formFields.message}</label>
                        <textarea rows={5} className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white" placeholder={data.content.contact.formFields.message}></textarea>
                      </div>
                      <div className="flex items-start">
                        <input type="checkbox" className="mt-1 mr-3" id="privacy-law-firm" />
                        <label htmlFor="privacy-law-firm" className="text-sm text-gray-300">{data.content.contact.formFields.privacy}</label>
                      </div>
                      {!isEditing ? (
                        <a href={mailHref(data.content.contact.email, "Consulta desde sitio web")}>
                          <Button className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold">Enviar consulta</Button>
                        </a>
                      ) : (
                        <Button className="w-full bg-white text-black hover:bg-gray-200 py-3 text-lg font-semibold" disabled>Enviar consulta</Button>
                      )}
                      <p className="text-center text-sm text-gray-400">Respuesta garantizada en 24 horas • Consulta inicial gratuita</p>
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
                          <EditableElement type="text" field="content.contact.phone" value={data.content.contact.phone} title="Teléfono principal">
                            <p className="text-white font-medium">{data.content.contact.phone}</p>
                          </EditableElement>
                        </div>
                      </div>

                      {/* WhatsApp (nuevo) */}
                      <div className="flex items-center">
                        <PhoneIcon />
                        <div className="ml-4">
                          <p className="text-gray-400 text-sm">WhatsApp</p>
                          <EditableElement type="text" field="content.contact.whatsapp" value={data.content.contact.whatsapp} title="Número de WhatsApp">
                            {!isEditing ? (
                              <a
                                href={waHref(data.content.contact.whatsapp)}
                                target="_blank"
                                rel="noreferrer"
                                className="text-white font-medium underline"
                              >
                                {data.content.contact.whatsapp}
                              </a>
                            ) : (
                              <p className="text-white font-medium">{data.content.contact.whatsapp}</p>
                            )}
                          </EditableElement>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-center">
                        <MailIcon />
                        <div className="ml-4">
                          <p className="text-gray-400 text-sm">Email</p>
                          <EditableElement type="text" field="content.contact.email" value={data.content.contact.email} title="Email de contacto">
                            <p className="text-white font-medium">{data.content.contact.email}</p>
                          </EditableElement>
                        </div>
                      </div>

                      {/* Ubicación (texto + link en una sola edición) */}
                      {/* Ubicación (texto + link en una sola edición) */}
                      <div className="flex items-start">
                        <MapPinIcon />
                        <div className="ml-4">
                          <p className="text-gray-400 text-sm">Ubicación</p>
                          <EditableElement
                            type="object"
                            field="content.contact.address"
                            value={data.content.contact.address}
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
                              data.content.contact.address?.url ? (
                                <a
                                  href={data.content.contact.address.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-white font-medium underline"
                                >
                                  {data.content.contact.address.text}
                                </a>
                              ) : (
                                <p className="text-white font-medium">{data.content.contact.address.text}</p>
                              )
                            ) : (
                              <p className="text-white font-medium">
                                {data.content.contact.address?.text || "Click para editar"}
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
                          <EditableElement type="text" field="content.contact.hours" value={data.content.contact.hours} title="Horarios de atención">
                            <p className="text-white font-medium">{data.content.contact.hours}</p>
                          </EditableElement>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick WhatsApp */}
                  <div className="pt-2">
                    {!isEditing ? (
                      <a href={waHref(data.content.contact.whatsapp)} target="_blank" rel="noreferrer">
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
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-4 gap-8 mb-12">
                <div className="md:col-span-2">
                  <EditableElement type="text" field="name" value={data.name} title="Nombre de la firma">
                    <h3 className="text-2xl font-bold mb-4">{data.name}</h3>
                  </EditableElement>
                  <EditableElement type="text" field="description" value={data.description} title="Descripción de la firma">
                    <p className="text-gray-400 mb-6">{data.description}</p>
                  </EditableElement>
                  <EditableElement type="text" field="content.footer.collegeInfo" value={data.content.footer.collegeInfo} title="Información de colegiación">
                    <p className="text-gray-500 text-sm">{data.content.footer.collegeInfo}</p>
                  </EditableElement>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Legal</h4>
                  <div className="space-y-3 text-gray-400 text-sm">
                    <EditableElement type="text" field="content.footer.legalNotice" value={data.content.footer.legalNotice} title="Aviso legal">
                      <p className="hover:text-white cursor-pointer transition-colors">{data.content.footer.legalNotice}</p>
                    </EditableElement>
                    <EditableElement type="text" field="content.footer.privacyPolicy" value={data.content.footer.privacyPolicy} title="Política de privacidad">
                      <p className="hover:text-white cursor-pointer transition-colors">{data.content.footer.privacyPolicy}</p>
                    </EditableElement>
                    <EditableElement type="text" field="content.footer.termsOfService" value={data.content.footer.termsOfService} title="Términos de servicio">
                      <p className="hover:text-white cursor-pointer transition-colors">{data.content.footer.termsOfService}</p>
                    </EditableElement>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Contacto Rápido</h4>
                  <div className="space-y-3 text-gray-400 text-sm">
                    <p>{data.content.contact.whatsapp}</p>
                    <p>{data.content.contact.phone}</p>
                    <p>{data.content.contact.email}</p>
                    {!isEditing ? (
                      <a href={waHref(data.content.contact.whatsapp)} target="_blank" rel="noreferrer">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">WhatsApp</Button>
                      </a>
                    ) : (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" disabled>WhatsApp</Button>
                    )}
                  </div>
                </div>
              </div>

              <Separator className="bg-gray-800 mb-8" />

              <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
                <div className="text-gray-400 text-sm text-center lg:text-left">
                  <p>© 2024 {data.name}. Todos los derechos reservados.</p>
                  <EditableElement type="textarea" field="content.footer.disclaimer" value={data.content.footer.disclaimer} title="Descargo de responsabilidad" className="mt-2">
                    <p className="mt-2">{data.content.footer.disclaimer}</p>
                  </EditableElement>
                </div>
                <EditableElement type="text" field="content.footer.lastUpdated" value={data.content.footer.lastUpdated} title="Fecha de última actualización">
                  <p className="text-gray-500 text-sm">{data.content.footer.lastUpdated}</p>
                </EditableElement>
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
          // isSaving={isSaving}              // ❌ quítalo o tipa el modal para aceptarlo
          listSchema={editModal.listSchema}
          transformIn={editModal.transformIn}
          transformOut={editModal.transformOut}
          objectSchema={editModal.objectSchema}  // 👈 NUEVO
          imageMode="id"
          imageValueToUrl={toImgUrl}
        />
      </div>
    </ProtectedPage>
  )
}
