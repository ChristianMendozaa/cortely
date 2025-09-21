"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, Eye, Music } from "lucide-react"

interface EditModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (value: any) => void
  title: string
  type: "text" | "textarea" | "image" | "media" | "list"
  value: any
  placeholder?: string
  mediaType?: "spotify" | "youtube" | "tiktok"
}

export function EditModal({ isOpen, onClose, onSave, title, type, value, placeholder, mediaType }: EditModalProps) {
  const getDefaultValue = () => {
    switch (type) {
      case "list":
        return Array.isArray(value) ? value : []
      case "text":
      case "textarea":
      case "image":
      case "media":
        return value || ""
      default:
        return value || ""
    }
  }

  const [editValue, setEditValue] = useState(getDefaultValue())
  const [preview, setPreview] = useState<string | null>(null)
  const [isValidUrl, setIsValidUrl] = useState(true)

  useEffect(() => {
    setEditValue(getDefaultValue())
    setPreview(null)
    setIsValidUrl(true)
  }, [value, isOpen, type])

  const validateUrl = (url: string) => {
    if (!url) return true

    switch (mediaType) {
      case "spotify":
        return url.includes("spotify.com")
      case "youtube":
        return url.includes("youtube.com") || url.includes("youtu.be")
      case "tiktok":
        return url.includes("tiktok.com")
      default:
        return true
    }
  }

  const generatePreview = (url: string) => {
    if (!url || !validateUrl(url)) return null

    switch (mediaType) {
      case "spotify":
        let spotifyId = ""
        if (url.includes("/track/")) {
          spotifyId = url.split("/track/")[1].split("?")[0]
          return `https://open.spotify.com/embed/track/${spotifyId}?utm_source=generator&theme=0`
        } else if (url.includes("/artist/")) {
          spotifyId = url.split("/artist/")[1].split("?")[0]
          return `https://open.spotify.com/embed/artist/${spotifyId}?utm_source=generator&theme=0`
        }
        break
      case "youtube":
        let videoId = ""
        if (url.includes("youtu.be/")) {
          videoId = url.split("youtu.be/")[1].split("?")[0]
        } else if (url.includes("youtube.com/watch?v=")) {
          videoId = url.split("v=")[1].split("&")[0]
        } else if (url.includes("youtube.com/embed/")) {
          videoId = url.split("embed/")[1].split("?")[0]
        }
        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
        }
        break
      case "tiktok":
        const tiktokMatch = url.match(/\/video\/(\d+)/)
        if (tiktokMatch) {
          return `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`
        }
        break
    }
    return null
  }

  const handleUrlChange = (url: string) => {
    setEditValue(url)
    setIsValidUrl(validateUrl(url))
    if (mediaType) {
      setPreview(generatePreview(url))
    }
  }

  const handleSave = () => {
    if (type === "media" && !isValidUrl) return
    onSave(editValue)
    onClose()
  }

  const addListItem = () => {
    if (type === "list") {
      const currentList = Array.isArray(editValue) ? editValue : []
      setEditValue([...currentList, { title: "", url: "", description: "", year: "" }])
    }
  }

  const removeListItem = (index: number) => {
    if (type === "list" && Array.isArray(editValue)) {
      setEditValue(editValue.filter((_: any, i: number) => i !== index))
    }
  }

  const updateListItem = (index: number, field: string, value: string) => {
    if (type === "list" && Array.isArray(editValue)) {
      const updated = [...editValue]
      updated[index] = { ...updated[index], [field]: value }
      setEditValue(updated)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {type === "text" && (
            <div>
              <Label>Texto</Label>
              <Input value={editValue || ""} onChange={(e) => setEditValue(e.target.value)} placeholder={placeholder} />
            </div>
          )}

          {type === "textarea" && (
            <div>
              <Label>Contenido</Label>
              <Textarea
                value={editValue || ""}
                onChange={(e) => setEditValue(e.target.value)}
                placeholder={placeholder}
                rows={8}
              />
            </div>
          )}

          {type === "image" && (
            <div>
              <Label>URL de la imagen</Label>
              <Input
                value={editValue || ""}
                onChange={(e) => setEditValue(e.target.value)}
                placeholder="https://ejemplo.com/imagen.jpg"
              />
              {editValue && (
                <div className="mt-2">
                  <img
                    src={editValue || "/placeholder.svg"}
                    alt="Preview"
                    className="max-w-full h-32 object-cover rounded"
                  />
                </div>
              )}
            </div>
          )}

          {type === "media" && (
            <div>
              <Label>URL de {mediaType}</Label>
              <Input
                value={editValue || ""}
                onChange={(e) => handleUrlChange(e.target.value)}
                placeholder={`https://${mediaType}.com/...`}
                className={!isValidUrl ? "border-red-500" : ""}
              />
              {!isValidUrl && <p className="text-red-500 text-sm mt-1">URL no válida para {mediaType}</p>}
              {preview && isValidUrl && (
                <div className="mt-4">
                  <Label className="flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    Vista previa
                  </Label>
                  <div className="mt-2 border rounded">
                    {mediaType === "tiktok" ? (
                      <iframe
                        src={preview}
                        width="100%"
                        height="400"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <iframe
                        src={preview}
                        width="100%"
                        height="200"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {type === "list" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <Label>Lista de elementos</Label>
                <Button onClick={addListItem} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar
                </Button>
              </div>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {(Array.isArray(editValue) ? editValue : []).map((item: any, index: number) => (
                  <div key={index} className="border p-4 rounded space-y-2">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">Elemento {index + 1}</Badge>
                      <Button onClick={() => removeListItem(index)} size="sm" variant="destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div>
                        <Label>Título</Label>
                        <Input
                          value={item?.title || ""}
                          onChange={(e) => updateListItem(index, "title", e.target.value)}
                          placeholder="Título"
                        />
                      </div>
                      {title && title.toLowerCase().includes("reconocimiento") && (
                        <div>
                          <Label>Año</Label>
                          <Input
                            value={item?.year || ""}
                            onChange={(e) => updateListItem(index, "year", e.target.value)}
                            placeholder="2024"
                          />
                        </div>
                      )}
                      {mediaType === "youtube" && (
                        <div>
                          <Label>ID del Video</Label>
                          <Input
                            value={item?.id || ""}
                            onChange={(e) => updateListItem(index, "id", e.target.value)}
                            placeholder="dQw4w9WgXcQ"
                          />
                        </div>
                      )}
                      {mediaType === "tiktok" && (
                        <div>
                          <Label>ID del Video</Label>
                          <Input
                            value={item?.id || ""}
                            onChange={(e) => updateListItem(index, "id", e.target.value)}
                            placeholder="7348209185651215622"
                          />
                        </div>
                      )}
                    </div>
                    <div>
                      <Label>URL/Enlace</Label>
                      <Input
                        value={item?.url || ""}
                        onChange={(e) => {
                          updateListItem(index, "url", e.target.value)
                          if (mediaType === "youtube" && e.target.value) {
                            let videoId = ""
                            if (e.target.value.includes("youtu.be/")) {
                              videoId = e.target.value.split("youtu.be/")[1].split("?")[0]
                            } else if (e.target.value.includes("youtube.com/watch?v=")) {
                              videoId = e.target.value.split("v=")[1].split("&")[0]
                            }
                            if (videoId) {
                              updateListItem(index, "id", videoId)
                            }
                          } else if (mediaType === "tiktok" && e.target.value) {
                            const tiktokMatch = e.target.value.match(/\/video\/(\d+)/)
                            if (tiktokMatch) {
                              updateListItem(index, "id", tiktokMatch[1])
                            }
                          }
                        }}
                        placeholder="https://..."
                      />
                    </div>
                    <div>
                      <Label>Descripción</Label>
                      <Textarea
                        value={item?.description || ""}
                        onChange={(e) => updateListItem(index, "description", e.target.value)}
                        placeholder="Descripción del elemento"
                        rows={3}
                      />
                    </div>
                    {(mediaType === "youtube" || mediaType === "tiktok") && item?.url && (
                      <div className="mt-2">
                        <Label className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          Vista previa
                        </Label>
                        <div className="mt-2 border rounded">
                          {mediaType === "youtube" && item.id && (
                            <iframe
                              src={`https://www.youtube.com/embed/${item.id}?rel=0&modestbranding=1`}
                              width="100%"
                              height="200"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          )}
                          {mediaType === "tiktok" && item.id && (
                            <div className="p-4 text-center bg-gray-50">
                              <Music className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                              <p className="text-sm text-gray-600">TikTok: {item.title}</p>
                              <a
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-blue-500 hover:underline"
                              >
                                Ver en TikTok
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={type === "media" && !isValidUrl}>
            Guardar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
