"use client"

import { useState, useEffect, useCallback } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, UploadCloud, Image as ImageIcon } from "lucide-react"

interface EditModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (value: any) => void
  title: string
  type: "text" | "textarea" | "image" | "media" | "list"
  value: any
  placeholder?: string
  mediaType?: "spotify" | "youtube" | "tiktok"

  /** Nuevo: función de subida (inyectada por cada blueprint) */
  onUploadImage?: (file: File) => Promise<{ id: string; url?: string }>

  /** Nuevo: cómo devolver el valor al blueprint cuando type==="image" */
  imageMode?: "id" | "url" // default "id"
}

export function EditModal({
  isOpen,
  onClose,
  onSave,
  title,
  type,
  value,
  placeholder,
  mediaType,
  onUploadImage,
  imageMode = "id",
}: EditModalProps) {
  const getDefaultValue = () => {
    switch (type) {
      case "list":
        return Array.isArray(value) ? value : []
      case "text":
      case "textarea":
      case "image":
      case "media":
      default:
        return value ?? ""
    }
  }

  const [editValue, setEditValue] = useState<any>(getDefaultValue())
  const [isUploading, setIsUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [filePreview, setFilePreview] = useState<string | null>(null)

  // Estados existentes para "media" y "list"
  const [preview, setPreview] = useState<string | null>(null)
  const [isValidUrl, setIsValidUrl] = useState(true)

  useEffect(() => {
    setEditValue(getDefaultValue())
    setPreview(null)
    setIsValidUrl(true)
    setFile(null)
    setFilePreview(null)
  }, [value, isOpen, type])

  // ---- Helpers solo para media (se mantiene por compatibilidad con tus otros tipos) ----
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
      case "spotify": {
        let id = ""
        if (url.includes("/track/")) {
          id = url.split("/track/")[1].split("?")[0]
          return `https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`
        } else if (url.includes("/artist/")) {
          id = url.split("/artist/")[1].split("?")[0]
          return `https://open.spotify.com/embed/artist/${id}?utm_source=generator&theme=0`
        }
        break
      }
      case "youtube": {
        let videoId = ""
        if (url.includes("youtu.be/")) videoId = url.split("youtu.be/")[1].split("?")[0]
        else if (url.includes("youtube.com/watch?v=")) videoId = url.split("v=")[1].split("&")[0]
        else if (url.includes("youtube.com/embed/")) videoId = url.split("embed/")[1].split("?")[0]
        if (videoId) return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`
        break
      }
      case "tiktok": {
        const m = url.match(/\/video\/(\d+)/)
        if (m) return `https://www.tiktok.com/embed/v2/${m[1]}`
        break
      }
    }
    return null
  }

  const handleUrlChange = (url: string) => {
    setEditValue(url)
    setIsValidUrl(validateUrl(url))
    if (mediaType) setPreview(generatePreview(url))
  }

  // ---- Manejo de archivos para imágenes ----
  const onFileSelected = (f: File | null) => {
    setFile(f)
    if (filePreview) URL.revokeObjectURL(filePreview)
    setFilePreview(f ? URL.createObjectURL(f) : null)
  }

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    const f = e.dataTransfer.files?.[0]
    if (f) onFileSelected(f)
  }, [])

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleSave = async () => {
    // Para media, validación de URL
    if (type === "media" && !isValidUrl) return

    // Para imagen: subir archivo y devolver ID/URL
    if (type === "image") {
      if (!file) {
        // Si no hay archivo, simplemente conserva el valor actual (por si quieres cerrar sin cambios)
        onSave(editValue)
        onClose()
        return
      }
      if (!onUploadImage) {
        console.error("Falta onUploadImage en EditModal para subir archivos.")
        return
      }
      try {
        setIsUploading(true)
        const res = await onUploadImage(file)
        const output = imageMode === "url" ? (res.url ?? "") : res.id
        onSave(output)
        onClose()
      } catch (err) {
        console.error("Error subiendo imagen:", err)
      } finally {
        setIsUploading(false)
      }
      return
    }

    // Otros tipos
    onSave(editValue)
    onClose()
  }

  const addListItem = () => {
    if (type === "list") {
      const current = Array.isArray(editValue) ? editValue : []
      setEditValue([...current, { title: "", url: "", description: "", year: "" }])
    }
  }

  const removeListItem = (index: number) => {
    if (type === "list" && Array.isArray(editValue)) {
      setEditValue(editValue.filter((_: any, i: number) => i !== index))
    }
  }

  const updateListItem = (index: number, field: string, v: string) => {
    if (type === "list" && Array.isArray(editValue)) {
      const updated = [...editValue]
      updated[index] = { ...updated[index], [field]: v }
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
            <div className="space-y-3">
              <Label>Sube una imagen</Label>

              {/* Zona drag & drop */}
              <div
                onDrop={onDrop}
                onDragOver={onDragOver}
                className="border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:bg-muted/30"
                onClick={() => document.getElementById("edit-image-file")?.click()}
              >
                <div className="flex flex-col items-center gap-2">
                  <UploadCloud className="w-6 h-6" />
                  <p className="text-sm text-muted-foreground">
                    Arrastra y suelta una imagen aquí o haz clic para seleccionar
                  </p>
                </div>
                <input
                  id="edit-image-file"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)}
                />
              </div>

              {/* Preview */}
              {(filePreview || value) && (
                <div className="mt-2">
                  <Label>Vista previa</Label>
                  <div className="mt-2 rounded overflow-hidden border">
                    <img
                      src={filePreview || "/placeholder.svg"}
                      alt="Preview"
                      className="max-w-full h-40 object-cover"
                    />
                  </div>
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
                <div className="mt-4 border rounded overflow-hidden">
                  <iframe
                    src={preview}
                    width="100%"
                    height={mediaType === "tiktok" ? 400 : 220}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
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
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isUploading}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={isUploading || (type === "image" && !file && !value)}>
            {isUploading ? "Subiendo..." : "Guardar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
