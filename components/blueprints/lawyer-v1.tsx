"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { EditModal } from "@/components/ui/edit-modal"
import type { Site } from "@/lib/simulate-db"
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

interface LawyerV1Props {
  site: Site
  isEditing?: boolean
  onUpdate?: (updates: Partial<Site["data"]>) => void
}

// Datos por defecto para la plantilla de abogado
const defaultLawyerData = {
  name: "Dra. Sarah Chen",
  description: "Abogado especialista en derecho civil y laboral",
  whatsapp: "+52 1234567890",
  social: {
    linkedin: "juan-perez-abogado",
  },
  content: {
    hero: {
      title: "Dra. Sarah Chen",
      subtitle: "Abogado especialista en Derecho Civil y Laboral",
      slogan: "Justicia, experiencia y confianza a tu servicio",
      ctaText: "Agendar consulta",
      ctaWhatsapp: "+52 1234567890",
      profileImage: "Ixt8asdNmFfb8mAswoyQ",
    },
    profile: {
      title: "Perfil Profesional",
      biography:
        "Con más de 15 años de experiencia en el ejercicio del derecho, me especializo en brindar asesoría legal integral con un enfoque personalizado y resultados efectivos.",
      education: [
        { degree: "Licenciatura en Derecho", institution: "Universidad Nacional", year: "2008" },
        { degree: "Maestría en Derecho Civil", institution: "Universidad Autónoma", year: "2012" },
      ],
      certifications: [
        { name: "Certificación en Mediación", institution: "Colegio de Abogados", year: "2015" },
        { name: "Especialización en Derecho Laboral", institution: "Instituto Jurídico", year: "2018" },
      ],
      membership: {
        college: "Colegio de Abogados del Estado",
        number: "12345",
        since: "2008",
      },
    },
    services: {
      title: "Áreas de Especialización",
      categories: [
        {
          id: "civil",
          title: "Derecho Civil",
          description: "Contratos, responsabilidad civil, daños y perjuicios",
          scope: ["Contratos civiles", "Responsabilidad extracontractual", "Daños y perjuicios", "Derecho de familia"],
        },
        {
          id: "laboral",
          title: "Derecho Laboral",
          description: "Despidos, demandas laborales, negociación colectiva",
          scope: ["Despidos injustificados", "Demandas laborales", "Negociación colectiva", "Accidentes de trabajo"],
        },
        {
          id: "penal",
          title: "Derecho Penal",
          description: "Defensa penal, delitos menores y mayores",
          scope: [
            "Defensa penal",
            "Delitos contra la propiedad",
            "Delitos contra las personas",
            "Recursos de apelación",
          ],
        },
      ],
    },
    testimonials: {
      title: "Testimonios de Clientes",
      items: [
        {
          id: "1",
          name: "María González",
          case: "Caso de despido injustificado",
          testimonial:
            "Excelente profesional, logró resolver mi caso de manera exitosa y siempre me mantuvo informada del proceso.",
          rating: 5,
        },
        {
          id: "2",
          name: "Carlos Rodríguez",
          case: "Demanda civil por daños",
          testimonial:
            "Su experiencia y dedicación fueron clave para obtener una resolución favorable. Altamente recomendado.",
          rating: 5,
        },
      ],
    },
    awards: {
      title: "Reconocimientos",
      items: [
        {
          id: "1",
          title: "Mejor Abogado Laboralista del Año",
          description: "Reconocimiento otorgado por el Colegio de Abogados por excelencia en derecho laboral",
          year: "2023",
          image: "OyZJrdvhxaDi1iSEHAfh",
        },
        {
          id: "2",
          title: "Certificación de Excelencia Profesional",
          description: "Certificación por servicios legales de alta calidad y ética profesional",
          year: "2022",
          image: "4wqnRNBj8ok0UWExDVmS",
        },
      ],
    },
    contact: {
      title: "Contacto",
      whatsapp: "+52 1234567890",
      email: "contacto@sarahchenabogado.com",
      address: "Av. Reforma 123, Col. Centro, Ciudad de México",
      mapUrl: "https://maps.app.goo.gl/DTUgh91ovVWKmWks6",
      formFields: {
        name: "Nombre completo",
        email: "Correo electrónico",
        phone: "Teléfono",
        subject: "Asunto legal",
        message: "Describe tu caso",
        privacy: "Acepto el tratamiento de mis datos personales conforme a la política de privacidad",
      },
    },
    legal: {
      legalNotice: "Aviso Legal",
      privacyPolicy: "Política de Privacidad",
      collegeNumber: "Cédula Profesional: 12345678",
      fees: "Honorarios a presupuesto según la complejidad del caso",
      lastUpdated: "Última actualización: Enero 2024",
    },
  },
}

export function LawyerV1Template({ site, isEditing = false, onUpdate }: LawyerV1Props) {
  const [editModal, setEditModal] = useState<{
    isOpen: boolean
    type: string
    field: string
    value: any
    title: string
  }>({
    isOpen: false,
    type: "",
    field: "",
    value: "",
    title: "",
  })
  const [isSaving, setIsSaving] = useState(false)

  // Lee la base desde env y quita slashes finales
  const IMG_BASE =
    (process.env.NEXT_PUBLIC_SERVER_IMAGES_URL || "").replace(/\/+$/, "");

  // Si recibimos un id => compone la URL; si ya es URL absoluta, la deja igual (retrocompat)
  const toImgUrl = (value?: string) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `${IMG_BASE}/${value}`;
  };

  // Merge site data with default data
  const data = {
    ...defaultLawyerData,
    content: {
      ...defaultLawyerData.content,
      hero: { ...defaultLawyerData.content.hero },
      profile: { ...defaultLawyerData.content.profile },
      services: { ...defaultLawyerData.content.services },
      testimonials: { ...defaultLawyerData.content.testimonials },
      awards: { ...defaultLawyerData.content.awards },
      contact: { ...defaultLawyerData.content.contact },
      legal: { ...defaultLawyerData.content.legal },
    },
  }

  const openEditModal = (type: string, field: string, value: any, title: string) => {
    setEditModal({ isOpen: true, type, field, value, title })
  }

  const handleSave = async (newValue: any) => {
    if (!onUpdate) return

    setIsSaving(true)

    try {
      const fieldPath = editModal.field.split(".")
      const updates = { ...data }

      // Navigate to the correct nested field and update it
      let current = updates
      for (let i = 0; i < fieldPath.length - 1; i++) {
        if (!current[fieldPath[i]]) current[fieldPath[i]] = {}
        current = current[fieldPath[i]]
      }
      current[fieldPath[fieldPath.length - 1]] = newValue

      onUpdate(updates)
      setEditModal({ isOpen: false, type: "", field: "", value: "", title: "" })
    } catch (error) {
      console.error("Error saving:", error)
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
  }: {
    children: React.ReactNode
    type: string
    field: string
    value: any
    title: string
    className?: string
  }) => {
    if (!isEditing) return <div className={className}>{children}</div>

    return (
      <div
        className={`${className} relative group cursor-pointer hover:bg-gray-800/10 rounded p-2 -m-2 transition-colors`}
        onClick={() => openEditModal(type, field, value, title)}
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

  return (
     <ProtectedPage>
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
                value={data.content.hero.profileImage}
                title="Foto de perfil"
                className="inline-block"
              >
                <img
                  src={
                    // usa ID si existe; si tu data vieja trae profileImage (URL), igual funciona
                    toImgUrl(data.content.hero.profileImage || data.content.hero.profileImage)
                  }
                  alt="Foto profesional"
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto border-4 border-white/20 shadow-2xl object-cover"
                />
              </EditableElement>
            </div>

            <EditableElement
              type="text"
              field="content.hero.title"
              value={data.content.hero.title}
              title="Nombre completo"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-white">{data.content.hero.title}</h1>
            </EditableElement>

            <EditableElement
              type="text"
              field="content.hero.subtitle"
              value={data.content.hero.subtitle}
              title="Especialidad"
            >
              <p className="text-xl sm:text-2xl text-gray-300 mb-6">{data.content.hero.subtitle}</p>
            </EditableElement>

            <EditableElement type="text" field="content.hero.slogan" value={data.content.hero.slogan} title="Eslogan">
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">{data.content.hero.slogan}</p>
            </EditableElement>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-white text-black hover:bg-gray-200 px-8 py-3 text-lg font-semibold w-full sm:w-auto"
              >
                <PhoneIcon />
                <EditableElement
                  type="text"
                  field="content.hero.ctaText"
                  value={data.content.hero.ctaText}
                  title="Texto del botón principal"
                  className="ml-2"
                >
                  {data.content.hero.ctaText}
                </EditableElement>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg w-full sm:w-auto bg-transparent"
              >
                <MailIcon />
                <span className="ml-2">Contactar</span>
              </Button>
            </div>

            <div className="mt-12 text-sm text-gray-500">
              <p>Confidencialidad garantizada • Consulta inicial gratuita</p>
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
              value={data.content.profile.title}
              title="Título de la sección"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{data.content.profile.title}</h2>
            </EditableElement>

            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6 flex items-center">
                  <ScaleIcon />
                  <span className="ml-3">Biografía</span>
                </h3>
                <EditableElement
                  type="textarea"
                  field="content.profile.biography"
                  value={data.content.profile.biography}
                  title="Biografía profesional"
                >
                  <p className="text-gray-300 text-lg leading-relaxed">{data.content.profile.biography}</p>
                </EditableElement>

                <div className="mt-8">
                  <h4 className="text-xl font-semibold mb-4">Colegiación</h4>
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <EditableElement
                      type="text"
                      field="content.profile.membership.college"
                      value={data.content.profile.membership.college}
                      title="Colegio de abogados"
                    >
                      <p className="text-gray-300">{data.content.profile.membership.college}</p>
                    </EditableElement>
                    <EditableElement
                      type="text"
                      field="content.profile.membership.number"
                      value={data.content.profile.membership.number}
                      title="Número de colegiado"
                    >
                      <p className="text-gray-400">Número: {data.content.profile.membership.number}</p>
                    </EditableElement>
                    <EditableElement
                      type="text"
                      field="content.profile.membership.since"
                      value={data.content.profile.membership.since}
                      title="Año de colegiación"
                    >
                      <p className="text-gray-400">Desde: {data.content.profile.membership.since}</p>
                    </EditableElement>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6 flex items-center">
                    <GavelIcon />
                    <span className="ml-3">Formación Académica</span>
                  </h3>
                  <EditableElement
                    type="list"
                    field="content.profile.education"
                    value={data.content.profile.education}
                    title="Formación académica"
                  >
                    <div className="space-y-4">
                      {data.content.profile.education.map((edu, index) => (
                        <div key={index} className="bg-gray-800 p-4 rounded-lg">
                          <h4 className="font-semibold text-white">{edu.degree}</h4>
                          <p className="text-gray-300">{edu.institution}</p>
                          <p className="text-gray-400 text-sm">{edu.year}</p>
                        </div>
                      ))}
                    </div>
                  </EditableElement>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold mb-6 flex items-center">
                    <ShieldIcon />
                    <span className="ml-3">Certificaciones</span>
                  </h3>
                  <EditableElement
                    type="list"
                    field="content.profile.certifications"
                    value={data.content.profile.certifications}
                    title="Certificaciones"
                  >
                    <div className="space-y-4">
                      {data.content.profile.certifications.map((cert, index) => (
                        <div key={index} className="bg-gray-800 p-4 rounded-lg">
                          <h4 className="font-semibold text-white">{cert.name}</h4>
                          <p className="text-gray-300">{cert.institution}</p>
                          <p className="text-gray-400 text-sm">{cert.year}</p>
                        </div>
                      ))}
                    </div>
                  </EditableElement>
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
              value={data.content.services.title}
              title="Título de servicios"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{data.content.services.title}</h2>
            </EditableElement>

            <EditableElement
              type="list"
              field="content.services.categories"
              value={data.content.services.categories}
              title="Categorías de servicios"
            >
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.content.services.categories.map((category) => (
                  <Card
                    key={category.id}
                    className="bg-gray-900 border-gray-700 hover:border-gray-600 transition-colors"
                  >
                    <CardHeader>
                      <CardTitle className="text-white text-xl">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 mb-4">{category.description}</p>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-white text-sm">Alcances:</h4>
                        <ul className="text-gray-400 text-sm space-y-1">
                          {category.scope.map((item, index) => (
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
            </EditableElement>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <EditableElement
              type="text"
              field="content.testimonials.title"
              value={data.content.testimonials.title}
              title="Título de testimonios"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{data.content.testimonials.title}</h2>
            </EditableElement>

            <EditableElement
              type="list"
              field="content.testimonials.items"
              value={data.content.testimonials.items}
              title="Testimonios de clientes"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {data.content.testimonials.items.map((testimonial) => (
                  <Card key={testimonial.id} className="bg-gray-800 border-gray-700">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <StarIcon key={i} className="text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-gray-300 mb-4 italic">"{testimonial.testimonial}"</p>
                      <div>
                        <p className="font-semibold text-white">{testimonial.name}</p>
                        <p className="text-gray-400 text-sm">{testimonial.case}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </EditableElement>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-16 sm:py-20 bg-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <EditableElement
              type="text"
              field="content.awards.title"
              value={data.content.awards.title}
              title="Título de reconocimientos"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{data.content.awards.title}</h2>
            </EditableElement>

            <EditableElement
              type="list"
              field="content.awards.items"
              value={data.content.awards.items}
              title="Reconocimientos"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {data.content.awards.items.map((award) => (
                  <Card key={award.id} className="bg-gray-900 border-gray-700 overflow-hidden">
                    <div className="aspect-video bg-gray-800 relative">
                      <img
                        src={toImgUrl(award.image || award.image)}
                        alt={award.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold text-white">{award.title}</h3>
                        <Badge variant="secondary" className="bg-gray-700 text-gray-300">
                          {award.year}
                        </Badge>
                      </div>
                      <p className="text-gray-300">{award.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </EditableElement>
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
              value={data.content.contact.title}
              title="Título de contacto"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{data.content.contact.title}</h2>
            </EditableElement>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white">Formulario de Contacto</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Nombre completo</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
                          placeholder="Tu nombre completo"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono</label>
                        <input
                          type="tel"
                          className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
                          placeholder="Tu teléfono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Correo electrónico</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Asunto legal</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Tipo de caso o consulta"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Describe tu caso</label>
                      <textarea
                        rows={4}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-white"
                        placeholder="Describe brevemente tu situación legal..."
                      ></textarea>
                    </div>
                    <div className="flex items-start">
                      <input type="checkbox" className="mt-1 mr-3" id="privacy" />
                      <label htmlFor="privacy" className="text-sm text-gray-300">
                        Acepto el tratamiento de mis datos personales conforme a la política de privacidad
                      </label>
                    </div>
                    <Button className="w-full bg-white text-black hover:bg-gray-200">Enviar consulta</Button>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-6">Información de Contacto</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <PhoneIcon />
                      <EditableElement
                        type="text"
                        field="content.contact.whatsapp"
                        value={data.content.contact.whatsapp}
                        title="Teléfono WhatsApp"
                        className="ml-3"
                      >
                        <span className="text-gray-300">{data.content.contact.whatsapp}</span>
                      </EditableElement>
                    </div>
                    <div className="flex items-center">
                      <MailIcon />
                      <EditableElement
                        type="text"
                        field="content.contact.email"
                        value={data.content.contact.email}
                        title="Email de contacto"
                        className="ml-3"
                      >
                        <span className="text-gray-300">{data.content.contact.email}</span>
                      </EditableElement>
                    </div>
                    <div className="flex items-start">
                      <MapPinIcon />
                      <EditableElement
                        type="textarea"
                        field="content.contact.address"
                        value={data.content.contact.address}
                        title="Dirección del despacho"
                        className="ml-3"
                      >
                        <span className="text-gray-300">{data.content.contact.address}</span>
                      </EditableElement>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Ubicación del Despacho</h3>
                  <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden">
                    <EditableElement
                      type="text"
                      field="content.contact.mapUrl"
                      value={data.content.contact.mapUrl}
                      title="URL del mapa embebido"
                    >
                      <iframe
                        src={data.content.contact.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </EditableElement>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <EditableElement type="text" field="name" value={data.name} title="Nombre del abogado">
                  <h3 className="text-xl font-bold mb-4">{data.name}</h3>
                </EditableElement>
                <EditableElement type="text" field="description" value={data.description} title="Descripción breve">
                  <p className="text-gray-400">{data.description}</p>
                </EditableElement>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <div className="space-y-2 text-gray-400 text-sm">
                  <EditableElement
                    type="text"
                    field="content.legal.legalNotice"
                    value={data.content.legal.legalNotice}
                    title="Aviso legal"
                  >
                    <p>{data.content.legal.legalNotice}</p>
                  </EditableElement>
                  <EditableElement
                    type="text"
                    field="content.legal.privacyPolicy"
                    value={data.content.legal.privacyPolicy}
                    title="Política de privacidad"
                  >
                    <p>{data.content.legal.privacyPolicy}</p>
                  </EditableElement>
                  <EditableElement
                    type="text"
                    field="content.legal.collegeNumber"
                    value={data.content.legal.collegeNumber}
                    title="Número de colegiado"
                  >
                    <p>{data.content.legal.collegeNumber}</p>
                  </EditableElement>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Honorarios</h4>
                <EditableElement
                  type="text"
                  field="content.legal.fees"
                  value={data.content.legal.fees}
                  title="Información sobre honorarios"
                >
                  <p className="text-gray-400 text-sm">{data.content.legal.fees}</p>
                </EditableElement>
              </div>
            </div>

            <Separator className="bg-gray-800 mb-8" />

            <div className="flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm">
              <p>© 2024 {data.name}. Todos los derechos reservados.</p>
              <EditableElement
                type="text"
                field="content.legal.lastUpdated"
                value={data.content.legal.lastUpdated}
                title="Fecha de última actualización"
              >
                <p>{data.content.legal.lastUpdated}</p>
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
        type={editModal.type}
        value={editModal.value}
        title={editModal.title}
        isSaving={isSaving}
      />
    </div>
    </ProtectedPage>
  )
}
