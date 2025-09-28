"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EditModal } from "@/components/ui/edit-modal"
import { Music, Play, Heart, Mail, Phone, Instagram, Youtube, Music2, Award, Edit3 } from "lucide-react"
import type { Site } from "@/lib/simulate-db"
import { ProtectedPage } from "../protected-page"

interface EditableElementProps {
  value: any
  onChange: (value: any) => void
  isEditing: boolean
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
  modalTitle: string
  modalType: "text" | "textarea" | "image" | "media" | "list"
  placeholder?: string
  mediaType?: "spotify" | "youtube" | "tiktok"
}

function EditableElement({
  value,
  onChange,
  isEditing,
  className = "",
  style,
  children,
  modalTitle,
  modalType,
  placeholder,
  mediaType,
}: EditableElementProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleClick = () => {
    if (isEditing) {
      setIsModalOpen(true)
    }
  }

  return (
    <>
      <div
        className={`${className} ${
          isEditing
            ? "cursor-pointer hover:bg-blue-50 hover:ring-2 hover:ring-blue-200 rounded-lg p-1 -m-1 relative group transition-all"
            : ""
        }`}
        onClick={handleClick}
        style={style}
      >
        {children}
        {isEditing && (
          <Edit3 className="absolute -right-1 -top-1 w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-full p-0.5 shadow-sm" />
        )}
      </div>

      <EditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onChange}
        title={modalTitle}
        type={modalType}
        value={value}
        placeholder={placeholder}
        mediaType={mediaType}
      />
    </>
  )
}

const artistData = {
  name: "Mei Hoff",
  fullName: "Mireille Hoffmann",
  tagline: "La vie en mélodie",
  description: "Cantante franco-boliviana • Chanson française • Jazz • Expresión artística íntima",
  presentationNarrative: `Hay voces que no nacen para llenar estadios, sino para encender emociones profundas en cada corazón. Voces que atraviesan océanos, culturas y recuerdos para encontrarse con quienes las escuchan. Ella es una de esas voces.

Nacida en Francia y forjada entre melodías y sentimientos, descubrió desde muy joven que su lugar estaba en el escenario. Entre las armonías cantadas en iglesias y los bailes en pequeños escenarios, aprendió a explorar el arte como se explora un secreto: con pasión auténtica y sin temor a mostrarse tal como es.

Formada en París, en canto, teatro y danza, pulió su talento en conservatorios y dio vida a proyectos que fusionan mantras, jazz y el espíritu de las canciones francesas. Su esencia se resume en una idea que lleva su sello: la vie en mélodie / la vida en melodía. Esta concepción poética se traduce en una sensibilidad única que hace de cada nota un gesto de amor y de cada presentación, un momento inolvidable.

Hoy, en Bolivia, une la elegancia y el ingenio francés con la calidez y el color de la cultura boliviana. Su voz versátil y su presencia magnética transforman el escenario en un viaje donde la música, el vestuario, el gesto y la risa se funden para contar historias que despiertan el alma.

Ella no interpreta simples canciones: cuenta emociones. No repite estilos: los transforma. Y cada vez que pisa el escenario, algo en cada espectador se enciende, como la luz de un instante mágico que invita a soñar.

Bienvenidos al encanto y a la magia de Mei Hoff.`,
  photos: [
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%284%29-2HM9jPV6dLcLjo19dFsTl2tVQ1a5n1.jpeg",
      alt: "Mei Hoff en vestido elegante",
      type: "glamour",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%287%29-uxyFJp84X4uuYTHAYqneL1pPjqAaWI.jpeg",
      alt: "Retrato artístico de Mei Hoff",
      type: "portrait",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%283%29-Hg3xIhO2Ygiv7AHepyQ8PmdQcqTFke.jpeg",
      alt: "Mei Hoff en concierto",
      type: "performance",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%286%29-4VYAPLy4xgdmOEk57fZUIKdo1DaS4C.jpeg",
      alt: "Mei Hoff sonriendo",
      type: "portrait",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%285%29-Llmh64kjZA1cPRd3b9Z5r7VY8oC6oz.jpeg",
      alt: "Mei Hoff cantando",
      type: "performance",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%281%29-i008rFXRHT9G3YGJAAGgeqgWPJJsZD.jpeg",
      alt: "Mei Hoff en el escenario",
      type: "performance",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%288%29-rdUhVEgpVTsarSyjAwTqCqOr0FYfCI.jpeg",
      alt: "Mei Hoff con sombrero y piano",
      type: "casual",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%282%29-8DvYEskmSQj04jxSQCSlCkYLqCGSip.jpeg",
      alt: "Mei Hoff interpretando",
      type: "performance",
    },
  ],
  youtubeVideos: [
    { id: "pwtEMBmjaoM", title: "Performance Íntima en París", url: "https://www.youtube.com/watch?v=pwtEMBmjaoM" },
    { id: "IySS3NrqBuM", title: "Jazz en Vivo - La Paz", url: "https://www.youtube.com/watch?v=IySS3NrqBuM" },
    { id: "bWZ-tLKMrs4", title: "Chanson Française", url: "https://www.youtube.com/watch?v=bWZ-tLKMrs4" },
    { id: "SL7Di4IFwqI", title: "Colaboración Musical", url: "https://www.youtube.com/watch?v=SL7Di4IFwqI" },
    { id: "W-1L8K3-P_U", title: "Concierto Especial", url: "https://www.youtube.com/watch?v=W-1L8K3-P_U" },
  ],
  spotify: {
    artist: "4y9Mmm7crOffimBs5GUw2l",
    track: "4mg1a9Wx3ooaozlaqX7skR",
    songs: [
      { title: "La Vie en Mélodie", url: "https://open.spotify.com/track/4mg1a9Wx3ooaozlaqX7skR" },
      { title: "Corazón Boliviano", url: "https://open.spotify.com/track/example1" },
      { title: "Paris Dreams", url: "https://open.spotify.com/track/example2" },
    ],
  },
  tiktokVideos: [
    {
      id: "7476191776848628997",
      title: "Detrás de Escena",
      url: "https://www.tiktok.com/@meihoffartist/video/7476191776848628997",
    },
    {
      id: "7423868606275915013",
      title: "Ensayo Musical",
      url: "https://www.tiktok.com/@meihoffartist/video/7423868606275915013",
    },
    {
      id: "7348209185651215622",
      title: "Momento Espontáneo",
      url: "https://www.tiktok.com/@meihoffartist/video/7348209185651215622",
    },
  ],
  awards: [
    {
      title: "Premio Mejor Artista Emergente",
      description:
        "Reconocimiento por su contribución a la música franco-boliviana y su innovador estilo que fusiona culturas.",
      year: "2023",
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%284%29-2HM9jPV6dLcLjo19dFsTl2tVQ1a5n1.jpeg",
    },
    {
      title: "Festival Internacional de Jazz - La Paz",
      description:
        "Primer lugar en la categoría de interpretación vocal por su presentación de chanson française con influencias bolivianas.",
      year: "2022",
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%283%29-Hg3xIhO2Ygiv7AHepyQ8PmdQcqTFke.jpeg",
    },
    {
      title: "Reconocimiento Cultural Franco-Boliviano",
      description: "Por promover el intercambio cultural entre Francia y Bolivia a través de su arte musical.",
      year: "2024",
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/foto%20%287%29-uxyFJp84X4uuYTHAYqneL1pPjqAaWI.jpeg",
    },
  ],
  socialMedia: {
    tiktok: "https://www.tiktok.com/@meihoffartist",
    instagram: "https://www.instagram.com/meihoffartist/",
    youtube: "https://www.youtube.com/@meihoffartist",
    spotify: "https://open.spotify.com/artist/4y9Mmm7crOffimBs5GUw2l?si=p42mLyelTpONtrNJYxlCSw",
  },
  contact: {
    whatsapp: "+591 67111614",
    email: "hoffmannmireille88@gmail.com",
  },
  colorPalette: {
    primary: "#1F0E1C",
    secondary: "#F5C15C",
    accent: "#B375A4",
    background: "#FAF4ED",
    text: "#2D1E2F",
    textLight: "#FFFFFF",
    textMuted: "#6B5E6E",
    cardBg: "#FFFFFF",
    cardBorder: "#E8D7E4",
    buttonHover: "#E5A93D",
    overlay: "rgba(31, 14, 28, 0.6)",
  },
}

interface MeiHoffV1TemplateProps {
  site?: Site
  isEditing?: boolean
  onUpdate?: (updates: Partial<Site["data"]>) => void
}

export function MeiHoffV1Template({ site, isEditing = false, onUpdate }: MeiHoffV1TemplateProps) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [saving, setSaving] = useState(false)

  const updateArtistData = async (field: string, value: any) => {
    if (!onUpdate || !site) return

    setSaving(true)
    console.log("[v0] Saving field:", field, "with value:", value)

    try {
      const updates = {
        ...site.data,
        artistData: {
          ...site.data.artistData,
          [field]: value,
        },
      }
      await onUpdate(updates)

      setData((prev) => ({
        ...prev,
        [field]: value,
      }))
    } catch (error) {
      console.error("[v0] Error saving:", error)
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (site?.data?.artistData && isEditing) {
        setData({ ...artistData, ...site.data.artistData })
      } else {
        setData(artistData)
      }
      setLoading(false)
    }
    fetchData()
  }, [site, isEditing])

  // Auto-rotate hero images
  useEffect(() => {
    if (!data) return
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % data.photos.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [data])

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: `linear-gradient(to bottom right, ${artistData.colorPalette.primary}, ${artistData.colorPalette.accent})`,
        }}
      >
        <div className="text-center" style={{ color: artistData.colorPalette.textLight }}>
          <Music className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-4 animate-pulse" />
          <p className="text-sm sm:text-lg">Cargando la magia...</p>
        </div>
      </div>
    )
  }

  const { photos, youtubeVideos, tiktokVideos, socialMedia, contact, awards, spotify } = data

  return (
     <ProtectedPage>
    <div
      className="min-h-screen"
      style={{
        background: `linear-gradient(to bottom right, ${data.colorPalette.background}, ${data.colorPalette.background}, ${data.colorPalette.secondary}30)`,
      }}
    >
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-10"
          style={{
            background: `linear-gradient(to bottom right, ${data.colorPalette.overlay}, ${data.colorPalette.overlay.replace("0.6", "0.5")})`,
          }}
        />
        <div className="absolute inset-0 z-0">
          <EditableElement
            value={photos[currentPhotoIndex].url}
            onChange={(newSrc) => updateArtistData("heroImage", newSrc)}
            isEditing={isEditing}
            modalTitle="Cambiar imagen de fondo"
            modalType="image"
            placeholder="URL de la imagen"
          >
            <img
              src={photos[currentPhotoIndex].url || "/placeholder.svg"}
              alt={photos[currentPhotoIndex].alt}
              className="w-full h-full object-cover"
            />
          </EditableElement>
        </div>

        <div className="relative z-20 text-center px-4 max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto">
          <div className="mb-4 sm:mb-6 md:mb-8">
            <EditableElement
              value={data.description}
              onChange={(value) => updateArtistData("description", value)}
              isEditing={isEditing}
              modalTitle="Editar descripción"
              modalType="text"
              placeholder="Descripción del artista"
            >
              <Badge
                className="mb-3 sm:mb-4 text-xs px-2 py-1 sm:text-sm sm:px-4 sm:py-2 inline-flex items-center"
                style={{
                  background: `${data.colorPalette.secondary}30`,
                  color: data.colorPalette.textLight,
                  borderColor: `${data.colorPalette.secondary}50`,
                }}
              >
                <Music2 className="w-3 h-3 mr-1 sm:w-4 sm:h-4 sm:mr-2" />
                {data.description}
              </Badge>
            </EditableElement>

            <EditableElement
              value={data.name}
              onChange={(value) => updateArtistData("name", value)}
              isEditing={isEditing}
              modalTitle="Editar nombre del artista"
              modalType="text"
              placeholder="Nombre del artista"
            >
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 sm:mb-4 tracking-tight leading-tight"
                style={{ color: data.colorPalette.textLight }}
              >
                {data.name}
              </h1>
            </EditableElement>

            <EditableElement
              value={data.tagline}
              onChange={(value) => updateArtistData("tagline", value)}
              isEditing={isEditing}
              modalTitle="Editar eslogan"
              modalType="text"
              placeholder="Eslogan del artista"
            >
              <p
                className="text-base sm:text-lg md:text-xl lg:text-2xl font-light italic mb-4 sm:mb-6 md:mb-8"
                style={{ color: data.colorPalette.secondary }}
              >
                {data.tagline}
              </p>
            </EditableElement>
          </div>

          <div className="flex flex-col gap-3 mb-4 sm:mb-6 md:mb-8 sm:flex-row sm:justify-center sm:gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto px-6 py-3 rounded-full text-sm font-medium"
              style={{
                backgroundColor: data.colorPalette.secondary,
                color: data.colorPalette.primary,
              }}
              onClick={() => document.getElementById("media")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Play className="w-4 h-4 mr-2" />
              Escuchar Música
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-transparent text-sm font-medium"
              style={{
                borderColor: `${data.colorPalette.textLight}50`,
                color: data.colorPalette.textLight,
              }}
              onClick={() => document.getElementById("biografia")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Heart className="w-4 h-4 mr-2" />
              Conocer su Historia
            </Button>
          </div>

          {/* Photo indicators */}
          <div className="flex justify-center space-x-1">
            {photos.map((_, index) => (
              <button
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentPhotoIndex ? "w-6 sm:w-8" : "w-2"
                }`}
                style={{
                  backgroundColor:
                    index === currentPhotoIndex ? data.colorPalette.secondary : `${data.colorPalette.textLight}40`,
                }}
                onClick={() => setCurrentPhotoIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="biografia"
        className="py-8 sm:py-12 md:py-16 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.background}, ${data.colorPalette.background}, ${data.colorPalette.secondary}20)`,
        }}
      >
        <div className="max-w-4xl mx-auto">
          <EditableElement
            value="Una Voz que Enciende Emociones"
            onChange={(value) => updateArtistData("biographyTitle", value)}
            isEditing={isEditing}
            modalTitle="Editar título de biografía"
            modalType="text"
            placeholder="Título de biografía"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 md:mb-12"
              style={{ color: data.colorPalette.primary }}
            >
              Una Voz que Enciende Emociones
            </h2>
          </EditableElement>

          <Card
            className="backdrop-blur-sm shadow-xl"
            style={{
              backgroundColor: `${data.colorPalette.cardBg}CC`,
              borderColor: data.colorPalette.cardBorder,
            }}
          >
            <CardContent className="p-4 sm:p-6 md:p-8 lg:p-12">
              <EditableElement
                value={data.presentationNarrative}
                onChange={(value) => updateArtistData("presentationNarrative", value)}
                isEditing={isEditing}
                modalTitle="Editar narrativa de presentación"
                modalType="textarea"
                placeholder="Narrativa de presentación del artista..."
              >
                <div
                  className="prose prose-sm sm:prose-base max-w-none leading-relaxed text-justify whitespace-pre-line"
                  style={{ color: data.colorPalette.text }}
                >
                  {data.presentationNarrative}
                </div>
              </EditableElement>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        className="py-8 sm:py-12 md:py-16 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.background}, ${data.colorPalette.secondary}20)`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <EditableElement
            value="Momentos Capturados"
            onChange={(value) => updateArtistData("galleryTitle", value)}
            isEditing={isEditing}
            modalTitle="Editar título de galería"
            modalType="text"
            placeholder="Título de galería"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 md:mb-12"
              style={{ color: data.colorPalette.primary }}
            >
              Momentos Capturados
            </h2>
          </EditableElement>

          <EditableElement
            value={photos}
            onChange={(value) => updateArtistData("photos", value)}
            isEditing={isEditing}
            modalTitle="Editar galería de fotos"
            modalType="list"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {photos.map((photo, index) => (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  style={{
                    backgroundColor: data.colorPalette.cardBg,
                    borderColor: data.colorPalette.cardBorder,
                  }}
                >
                  <img
                    src={photo.url || "/placeholder.svg"}
                    alt={photo.alt}
                    className="w-full aspect-[4/5] object-cover"
                  />
                </Card>
              ))}
            </div>
          </EditableElement>
        </div>
      </section>

      <section
        id="media"
        className="py-8 sm:py-12 md:py-16 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.background}, ${data.colorPalette.secondary}20)`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <EditableElement
            value="Música y Videos"
            onChange={(value) => updateArtistData("mediaTitle", value)}
            isEditing={isEditing}
            modalTitle="Editar título de media"
            modalType="text"
            placeholder="Título de media"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 md:mb-12"
              style={{ color: data.colorPalette.primary }}
            >
              Música y Videos
            </h2>
          </EditableElement>

          <div className="mb-8 sm:mb-12">
            <EditableElement
              value="Escucha en Spotify"
              onChange={(value) => updateArtistData("spotifyTitle", value)}
              isEditing={isEditing}
              modalTitle="Editar título de Spotify"
              modalType="text"
              placeholder="Título de Spotify"
            >
              <h3
                className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 text-center"
                style={{ color: data.colorPalette.accent }}
              >
                Escucha en Spotify
              </h3>
            </EditableElement>

            <EditableElement
              value={spotify.songs}
              onChange={(value) => updateArtistData("spotifySongs", value)}
              isEditing={isEditing}
              modalTitle="Editar canciones de Spotify"
              modalType="list"
              mediaType="spotify"
            >
              <div className="grid grid-cols-1 gap-4 max-w-2xl mx-auto">
                <Card
                  className="overflow-hidden"
                  style={{
                    backgroundColor: data.colorPalette.cardBg,
                    borderColor: data.colorPalette.cardBorder,
                  }}
                >
                  <CardContent className="p-0">
                    <iframe
                      src={`https://open.spotify.com/embed/artist/${data.spotify.artist}?utm_source=generator&theme=0`}
                      width="100%"
                      height="352"
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      className="rounded-lg"
                    />
                  </CardContent>
                </Card>

                {spotify.songs &&
                  spotify.songs.map((song, index) => {
                    const trackId = song.url.split("/track/")[1]?.split("?")[0]
                    if (!trackId) return null

                    return (
                      <Card
                        key={index}
                        className="overflow-hidden"
                        style={{
                          backgroundColor: data.colorPalette.cardBg,
                          borderColor: data.colorPalette.cardBorder,
                        }}
                      >
                        <CardContent className="p-0">
                          <iframe
                            src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
                            width="100%"
                            height="152"
                            frameBorder="0"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            className="rounded-lg"
                          />
                        </CardContent>
                      </Card>
                    )
                  })}
              </div>
            </EditableElement>
          </div>

          <div className="mb-8 sm:mb-12">
            <EditableElement
              value="Videos de YouTube"
              onChange={(value) => updateArtistData("youtubeTitle", value)}
              isEditing={isEditing}
              modalTitle="Editar título de YouTube"
              modalType="text"
              placeholder="Título de YouTube"
            >
              <h3
                className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 text-center"
                style={{ color: data.colorPalette.accent }}
              >
                Videos de YouTube
              </h3>
            </EditableElement>

            <EditableElement
              value={youtubeVideos}
              onChange={(value) => updateArtistData("youtubeVideos", value)}
              isEditing={isEditing}
              modalTitle="Editar videos de YouTube"
              modalType="list"
              mediaType="youtube"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {youtubeVideos.map((video, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    style={{
                      backgroundColor: data.colorPalette.cardBg,
                      borderColor: data.colorPalette.cardBorder,
                    }}
                  >
                    <CardContent className="p-0">
                      <div className="relative aspect-video">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                          title={video.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                      <div className="p-3">
                        <h4 className="text-sm font-medium line-clamp-2" style={{ color: data.colorPalette.text }}>
                          {video.title}
                        </h4>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </EditableElement>
          </div>

          <div>
            <EditableElement
              value="TikTok"
              onChange={(value) => updateArtistData("tiktokTitle", value)}
              isEditing={isEditing}
              modalTitle="Editar título de TikTok"
              modalType="text"
              placeholder="Título de TikTok"
            >
              <h3
                className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6 text-center"
                style={{ color: data.colorPalette.accent }}
              >
                TikTok
              </h3>
            </EditableElement>

            <EditableElement
              value={tiktokVideos}
              onChange={(value) => updateArtistData("tiktokVideos", value)}
              isEditing={isEditing}
              modalTitle="Editar videos de TikTok"
              modalType="list"
              mediaType="tiktok"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
                {tiktokVideos.map((video, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    style={{
                      backgroundColor: data.colorPalette.cardBg,
                      borderColor: data.colorPalette.cardBorder,
                    }}
                  >
                    <CardContent className="p-0">
                      <div className="relative aspect-[9/16] max-h-80 sm:max-h-96">
                        <blockquote
                          className="tiktok-embed w-full h-full"
                          cite={video.url}
                          data-video-id={video.id}
                          style={{ maxWidth: "100%", minWidth: "325px" }}
                        >
                          <section>
                            <a
                              target="_blank"
                              title={video.title}
                              href={video.url}
                              className="flex items-center justify-center h-full bg-gray-100 rounded-lg"
                              rel="noreferrer"
                            >
                              <div className="text-center p-4">
                                <Music className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                                <p className="text-sm text-gray-600">Ver en TikTok</p>
                                <p className="text-xs text-gray-500 mt-1">{video.title}</p>
                              </div>
                            </a>
                          </section>
                        </blockquote>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </EditableElement>
          </div>
        </div>
      </section>

      <section
        className="py-8 sm:py-12 md:py-16 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.background}, ${data.colorPalette.accent}20)`,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <EditableElement
            value="Reconocimientos"
            onChange={(value) => updateArtistData("awardsTitle", value)}
            isEditing={isEditing}
            modalTitle="Editar título de reconocimientos"
            modalType="text"
            placeholder="Título de reconocimientos"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 sm:mb-8 md:mb-12"
              style={{ color: data.colorPalette.primary }}
            >
              Reconocimientos
            </h2>
          </EditableElement>

          <EditableElement
            value={awards}
            onChange={(value) => updateArtistData("awards", value)}
            isEditing={isEditing}
            modalTitle="Editar reconocimientos"
            modalType="list"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {awards.map((award, index) => (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  style={{
                    backgroundColor: data.colorPalette.cardBg,
                    borderColor: data.colorPalette.cardBorder,
                  }}
                >
                  <img
                    src={award.url || "/placeholder.svg"}
                    alt={award.title}
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge
                        variant="outline"
                        className="text-xs"
                        style={{
                          borderColor: data.colorPalette.secondary,
                          color: data.colorPalette.secondary,
                        }}
                      >
                        <Award className="w-3 h-3 mr-1" />
                        {award.year}
                      </Badge>
                    </div>
                    <h3
                      className="text-sm sm:text-base font-semibold mb-2 line-clamp-2"
                      style={{ color: data.colorPalette.primary }}
                    >
                      {award.title}
                    </h3>
                    <p className="text-xs sm:text-sm line-clamp-3" style={{ color: data.colorPalette.textMuted }}>
                      {award.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </EditableElement>
        </div>
      </section>

      <section
        className="py-8 sm:py-12 md:py-16 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.background}, ${data.colorPalette.secondary}20)`,
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <EditableElement
            value={`Conecta con ${data.name}`}
            onChange={(value) => updateArtistData("contactTitle", value)}
            isEditing={isEditing}
            modalTitle="Editar título de contacto"
            modalType="text"
            placeholder="Título de contacto"
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 md:mb-12"
              style={{ color: data.colorPalette.primary }}
            >
              Conecta con {data.name}
            </h2>
          </EditableElement>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Social Media */}
            <Card
              className="backdrop-blur-sm"
              style={{
                backgroundColor: `${data.colorPalette.cardBg}CC`,
                borderColor: data.colorPalette.cardBorder,
              }}
            >
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3
                  className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-6"
                  style={{ color: data.colorPalette.accent }}
                >
                  Redes Sociales
                </h3>
                <div className="space-y-3">
                  <EditableElement
                    value={socialMedia.instagram}
                    onChange={(value) => updateArtistData("instagramUrl", value)}
                    isEditing={isEditing}
                    modalTitle="Editar Instagram"
                    modalType="text"
                    placeholder="URL de Instagram"
                  >
                    <div
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ background: "linear-gradient(to right, #C13584, #E1306C)" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Instagram className="w-4 h-4" />
                        <span className="text-sm">Instagram</span>
                      </div>
                    </div>
                  </EditableElement>

                  <EditableElement
                    value={socialMedia.tiktok}
                    onChange={(value) => updateArtistData("tiktokUrl", value)}
                    isEditing={isEditing}
                    modalTitle="Editar TikTok"
                    modalType="text"
                    placeholder="URL de TikTok"
                  >
                    <div
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: "#000000" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Music className="w-4 h-4" />
                        <span className="text-sm">TikTok</span>
                      </div>
                    </div>
                  </EditableElement>

                  <EditableElement
                    value={socialMedia.youtube}
                    onChange={(value) => updateArtistData("youtubeUrl", value)}
                    isEditing={isEditing}
                    modalTitle="Editar YouTube"
                    modalType="text"
                    placeholder="URL de YouTube"
                  >
                    <div
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: "#FF0000" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Youtube className="w-4 h-4" />
                        <span className="text-sm">YouTube</span>
                      </div>
                    </div>
                  </EditableElement>

                  <EditableElement
                    value={socialMedia.spotify}
                    onChange={(value) => updateArtistData("spotifyUrl", value)}
                    isEditing={isEditing}
                    modalTitle="Editar Spotify"
                    modalType="text"
                    placeholder="URL de Spotify"
                  >
                    <div
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{ backgroundColor: "#1DB954" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Music2 className="w-4 h-4" />
                        <span className="text-sm">Spotify</span>
                      </div>
                    </div>
                  </EditableElement>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card
              className="backdrop-blur-sm"
              style={{
                backgroundColor: `${data.colorPalette.cardBg}CC`,
                borderColor: data.colorPalette.cardBorder,
              }}
            >
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3
                  className="text-base sm:text-lg md:text-xl font-semibold mb-4 sm:mb-6"
                  style={{ color: data.colorPalette.accent }}
                >
                  Contacto
                </h3>
                <div className="space-y-3">
                  <EditableElement
                    value={contact.whatsapp}
                    onChange={(value) => updateArtistData("whatsapp", value)}
                    isEditing={isEditing}
                    modalTitle="Editar WhatsApp"
                    modalType="text"
                    placeholder="+591 12345678"
                  >
                    <a
                      href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-lg hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: "#25D366" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">WhatsApp</span>
                      </div>
                    </a>
                  </EditableElement>

                  <EditableElement
                    value={contact.email}
                    onChange={(value) => updateArtistData("contactEmail", value)}
                    isEditing={isEditing}
                    modalTitle="Editar Email"
                    modalType="text"
                    placeholder="contacto@artista.com"
                  >
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: "#4285F4" }}
                    >
                      <div className="flex items-center space-x-3" style={{ color: data.colorPalette.textLight }}>
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">Email</span>
                      </div>
                    </a>
                  </EditableElement>

                  <div className="text-xs sm:text-sm mt-4 space-y-2" style={{ color: data.colorPalette.textMuted }}>
                    <p>
                      <strong>WhatsApp:</strong> {contact.whatsapp}
                    </p>
                    <p>
                      <strong>Email:</strong> {contact.email}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer
        className="py-4 sm:py-6 md:py-8 px-4 sm:px-6"
        style={{
          background: `linear-gradient(to right, ${data.colorPalette.primary}, ${data.colorPalette.accent})`,
          color: data.colorPalette.textLight,
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2" style={{ color: data.colorPalette.textLight }}>
            {data.name}
          </h3>
          <p
            className="italic mb-2 sm:mb-3 md:mb-4 text-sm sm:text-base"
            style={{ color: data.colorPalette.secondary }}
          >
            {data.tagline}
          </p>
          <p className="text-xs sm:text-sm opacity-80">
            © {new Date().getFullYear()} {data.name}. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {saving && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-sm font-medium">Guardando cambios...</span>
          </div>
        </div>
      )}
    </div>
    </ProtectedPage>
  )
}

export default MeiHoffV1Template
