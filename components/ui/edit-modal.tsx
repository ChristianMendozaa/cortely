// EditModal.tsx
"use client"
import { useState, useEffect, useCallback, useMemo, useRef } from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, UploadCloud } from "lucide-react"

type FieldType = "text" | "textarea" | "number" | "stringList" | "image"

export type ListField = {
  key: string
  label: string
  type?: FieldType
  placeholder?: string
  min?: number
  max?: number
  step?: number
}

interface EditModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (value: any) => void
  title: string
  /** TIPOS SOPORTADOS: ahora incluye "object" */
  type: "text" | "textarea" | "image" | "media" | "list" | "object"
  value: any
  placeholder?: string
  mediaType?: "spotify" | "youtube" | "tiktok"
  onUploadImage?: (file: File) => Promise<{ id: string; url?: string }>
  imageMode?: "id" | "url"
  imageValueToUrl?: (value: string) => string

  /** --- Para listas (mismo que ya tenías) --- */
  listSchema?: { fields: ListField[]; addLabel?: string }
  transformIn?: (value: any) => any[]
  transformOut?: (items: any[]) => any

  /** --- NUEVO: para objetos (varios campos sin lista) --- */
  objectSchema?: { fields: ListField[] }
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
  imageValueToUrl,
  listSchema,
  transformIn,
  transformOut,
  objectSchema,
}: EditModalProps) {
  const getDefaultValue = () => {
    switch (type) {
      case "list":
        if (Array.isArray(value)) return transformIn ? transformIn(value) : value
        return []
      case "object":
        // Un objeto plano con las claves del schema o el value recibido
        if (value && typeof value === "object" && !Array.isArray(value)) return { ...value }
        // Inicializa con campos vacíos según el schema
        const base: Record<string, any> = {}
        for (const f of (objectSchema?.fields || [])) {
          base[f.key] = f.type === "stringList" ? [] : ""
        }
        return base
      default:
        return value ?? ""
    }
  }

  const [editValue, setEditValue] = useState<any>(getDefaultValue())
  const [isUploading, setIsUploading] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isValidUrl, setIsValidUrl] = useState(true)
  const [fileMap, setFileMap] = useState<Record<string, { file: File; preview: string }>>({})
  const [progress, setProgress] = useState<number | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)

  useEffect(() => {
    setEditValue(getDefaultValue())
    setPreview(null)
    setIsValidUrl(true)
    setFile(null)
    setFilePreview(null)
    setProgress(null)
    setUploadError(null)
  }, [value, isOpen, type])
  // Manejo del botón "Atrás" del teléfono para cerrar el modal
  useEffect(() => {
    if (!isOpen) return
    const prev = history.state
    const marker = { ...prev, __edit_modal: true }
    try { history.pushState(marker, "", location.href) } catch { }

    const onPop = (ev: PopStateEvent) => {
      if (ev.state && ev.state.__edit_modal) onClose()
    }
    window.addEventListener("popstate", onPop)
    return () => {
      window.removeEventListener("popstate", onPop)
      // no navegamos; sólo restauramos el estado para evitar bucles
      try {
        if (history.state && (history.state as any).__edit_modal) {
          history.replaceState(prev, "", location.href)
        }
      } catch { }
    }
  }, [isOpen, onClose])

  // Empujar/quitar entrada de historial al abrir/cerrar el modal
  useEffect(() => {
  if (!isOpen) return
  const prev = history.state
  const marker = { ...prev, __edit_modal: true }
  try { history.pushState(marker, "", location.href) } catch {}

  const onPop = (ev: PopStateEvent) => {
    if ((ev.state as any)?.__edit_modal) onClose()
  }
  window.addEventListener("popstate", onPop)

  return () => {
    window.removeEventListener("popstate", onPop)
    try {
      if ((history.state as any)?.__edit_modal) {
        history.replaceState(prev, "", location.href)
      }
    } catch {}
  }
}, [isOpen, onClose])


  // Base del backend de imágenes
  const IMG_BASE = useMemo(
    () => (process.env.NEXT_PUBLIC_SERVER_IMAGES_URL || "").replace(/\/+$/, ""),
    []
  )

  // Subir imagen: devuelve { id, url }
  const uploadImage = (picked: File): Promise<{ id: string; url: string }> => {
    setProgress(null)
    setUploadError(null)

    const url = `${IMG_BASE}/upload-image/`
    const form = new FormData()
    form.append("file", picked)
    form.append("convert_webp", "true")

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open("POST", url, true)

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const pct = Math.round((e.loaded / e.total) * 100)
          setProgress(pct)
        }
      }

      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4) {
          try {
            if (xhr.status >= 200 && xhr.status < 300) {
              const json = JSON.parse(xhr.responseText)
              if (json?.id) {
                resolve({ id: json.id, url: `${IMG_BASE}/${json.id}` })
              } else {
                reject(new Error("Respuesta sin id del servidor de imágenes"))
              }
            } else {
              reject(new Error(`Error ${xhr.status}: ${xhr.responseText || "upload-image falló"}`))
            }
          } catch (err) {
            reject(err as Error)
          }
        }
      }

      xhr.onerror = () => reject(new Error("Error de red al subir imagen"))
      xhr.withCredentials = false
      xhr.send(form)
    })
  }

  // ------- helpers media -------
  const validateUrl = (url: string) => {
    if (!url) return true
    switch (mediaType) {
      case "spotify": return url.includes("spotify.com")
      case "youtube": return url.includes("youtube.com") || url.includes("youtu.be")
      case "tiktok": return url.includes("tiktok.com")
      default: return true
    }
  }
  const generatePreview = (url: string) => {
    if (!url || !validateUrl(url)) return null
    if (mediaType === "spotify") {
      let id = ""
      if (url.includes("/track/")) id = url.split("/track/")[1].split("?")[0]
      else if (url.includes("/artist/")) id = url.split("/artist/")[1].split("?")[0]
      return id ? `https://open.spotify.com/embed/${url.includes("/track/") ? "track" : "artist"}/${id}?utm_source=generator&theme=0` : null
    }
    if (mediaType === "youtube") {
      let videoId = ""
      if (url.includes("youtu.be/")) videoId = url.split("youtu.be/")[1].split("?")[0]
      else if (url.includes("watch?v=")) videoId = url.split("v=")[1].split("&")[0]
      else if (url.includes("/embed/")) videoId = url.split("embed/")[1].split("?")[0]
      return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1` : null
    }
    if (mediaType === "tiktok") {
      const m = url.match(/\/video\/(\d+)/)
      return m ? `https://www.tiktok.com/embed/v2/${m[1]}` : null
    }
    return null
  }
  const handleUrlChange = (url: string) => {
    setEditValue(url)
    setIsValidUrl(validateUrl(url))
    if (mediaType) setPreview(generatePreview(url))
  }

  // ------- imágenes -------
  const onFileSelected = (f: File | null) => {
    setFile(f)
    if (filePreview) URL.revokeObjectURL(filePreview)
    setFilePreview(f ? URL.createObjectURL(f) : null)
  }
  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); e.stopPropagation()
    const f = e.dataTransfer.files?.[0]
    if (f) onFileSelected(f)
  }, [])
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation() }

  // ------- LIST helpers -------
  const makeEmptyItem = () => {
    if (listSchema?.fields?.length) {
      return listSchema.fields.reduce((acc, f) => {
        acc[f.key] = f.type === "stringList" ? [] : ""
        return acc
      }, {} as Record<string, any>)
    }
    return {}
  }

  const addListItem = () => {
    if (type !== "list") return
    const current = Array.isArray(editValue) ? editValue : []
    setEditValue([...current, makeEmptyItem()])
  }

  // ------- SAVE -------
  const handleSave = async () => {
    if (type === "media" && !isValidUrl) return

    if (type === "image") {
      if (!file) { onSave(editValue); onClose(); return }
      try {
        setIsUploading(true)
        const doUpload = onUploadImage ?? uploadImage
        const res = await doUpload(file)
        const output = imageMode === "url" ? (res.url ?? "") : res.id
        onSave(output)
        onClose()
      } catch (e: any) {
        setUploadError(e?.message || "No se pudo subir la imagen")
      } finally {
        setIsUploading(false)
        setProgress(null)
      }
      return
    }

    if (type === "list") {
      let outputItems = Array.isArray(editValue) ? [...editValue] : []

      const hasImageFields = (listSchema?.fields || []).some(f => f.type === "image")
      if (hasImageFields) {
        setIsUploading(true)
        try {
          const doUpload = onUploadImage ?? uploadImage
          for (let i = 0; i < outputItems.length; i++) {
            for (const f of (listSchema?.fields || [])) {
              if (f.type !== "image") continue
              const k = `${i}:${f.key}`
              const entry = fileMap[k]
              if (entry?.file) {
                const res = await doUpload(entry.file)
                outputItems[i] = {
                  ...outputItems[i],
                  [f.key]: imageMode === "url" ? (res.url ?? "") : res.id
                }
              }
            }
          }
        } catch (e: any) {
          setUploadError(e?.message || "No se pudo subir una de las imágenes")
        } finally {
          setIsUploading(false)
          setProgress(null)
        }
      }

      const out = transformOut ? transformOut(outputItems) : outputItems
      onSave(out)
      onClose()
      return
    }

    if (type === "object") {
      let outputObj = { ...(editValue || {}) }

      const hasImageFields = (objectSchema?.fields || []).some(f => f.type === "image")
      if (hasImageFields) {
        setIsUploading(true)
        try {
          const doUpload = onUploadImage ?? uploadImage
          for (const f of (objectSchema?.fields || [])) {
            if (f.type !== "image") continue
            const k = `obj:${f.key}`
            const entry = fileMap[k]
            if (entry?.file) {
              const res = await doUpload(entry.file)
              outputObj = {
                ...outputObj,
                [f.key]: imageMode === "url" ? (res.url ?? "") : res.id
              }
            }
          }
        } catch (e: any) {
          setUploadError(e?.message || "No se pudo subir una de las imágenes")
        } finally {
          setIsUploading(false)
          setProgress(null)
        }
      }
      onSave(outputObj)
      onClose()
      return
    }

    onSave(editValue)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="sr-only">
            Editor de contenido
          </DialogDescription>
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
              <Textarea value={editValue || ""} onChange={(e) => setEditValue(e.target.value)} placeholder={placeholder} rows={8} />
            </div>
          )}

          {type === "image" && (
            <div className="space-y-3">
              <Label>Sube una imagen</Label>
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
                <input id="edit-image-file" type="file" accept="image/*" className="hidden"
                  onChange={(e) => onFileSelected(e.target.files?.[0] ?? null)} />
              </div>

              {(filePreview || value) && (
                <div className="mt-2">
                  <Label>Vista previa</Label>
                  <div className="mt-2 rounded overflow-hidden border">
                    <img
                      src={
                        filePreview ||
                        (typeof value === "string" && value
                          ? (imageValueToUrl ? imageValueToUrl(value) : value)
                          : "/placeholder.svg")
                      }
                      alt="Preview"
                      className="max-w-full h-40 object-cover"
                    />
                    {isUploading && (
                      <p className="text-xs text-muted-foreground mt-2">
                        Subiendo… {progress !== null ? `${progress}%` : ""}
                      </p>
                    )}
                    {uploadError && (
                      <p className="text-xs text-red-500 mt-1">{uploadError}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {type === "media" && (
            <div>
              <Label>URL de {mediaType}</Label>
              <Input value={editValue || ""} onChange={(e) => handleUrlChange(e.target.value)}
                placeholder={`https://${mediaType}.com/...`} className={!isValidUrl ? "border-red-500" : ""} />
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
                  {listSchema?.addLabel || "Agregar"}
                </Button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {(Array.isArray(editValue) ? editValue : []).map((item: any, index: number) => (
                  <div key={index} className="border p-4 rounded space-y-3">
                    <div className="flex justify-between items-center">
                      <Badge variant="outline">Elemento {index + 1}</Badge>
                      <Button onClick={() => setEditValue(editValue.filter((_: any, i: number) => i !== index))} size="sm" variant="destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {(listSchema?.fields || []).map((f) => {
                      const v = item?.[f.key]

                      if (f.type === "textarea") {
                        return (
                          <div key={f.key}>
                            <Label>{f.label}</Label>
                            <Textarea
                              value={v || ""}
                              onChange={(e) => {
                                const copy = [...editValue]
                                copy[index] = { ...copy[index], [f.key]: e.target.value }
                                setEditValue(copy)
                              }}
                              placeholder={f.placeholder}
                              rows={3}
                            />
                          </div>
                        )
                      }

                      if (f.type === "number" || f.type === "text" || !f.type) {
                        return (
                          <div key={f.key}>
                            <Label>{f.label}</Label>
                            <Input
                              type={f.type === "number" ? "number" : "text"}
                              value={v ?? ""}
                              onChange={(e) => {
                                const copy = [...(editValue || [])]
                                copy[index] = { ...copy[index], [f.key]: e.target.value }
                                setEditValue(copy)
                              }}
                              placeholder={f.placeholder}
                              min={f.type === "number" ? f.min : undefined}
                              max={f.type === "number" ? f.max : undefined}
                              step={f.type === "number" ? f.step : undefined}
                            />
                          </div>
                        )
                      }

                      if (f.type === "stringList") {
                        const list = Array.isArray(v) ? v : []
                        const update = (next: string[]) => {
                          const copy = [...editValue]
                          copy[index] = { ...copy[index], [f.key]: next }
                          setEditValue(copy)
                        }

                        return (
                          <div key={f.key}>
                            <Label>{f.label}</Label>
                            <div className="space-y-2">
                              {list.map((s, i) => (
                                <div key={i} className="flex gap-2">
                                  <Input
                                    value={s}
                                    onChange={(e) => {
                                      const next = [...list]
                                      next[i] = e.target.value
                                      update(next)
                                    }}
                                    placeholder={f.placeholder || "Elemento"}
                                  />
                                  <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => update(list.filter((_, ii) => ii !== i))}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                              <Button type="button" variant="outline" size="sm" onClick={() => update([...list, ""])}>
                                <Plus className="w-4 h-4 mr-2" />
                                Añadir elemento
                              </Button>
                            </div>
                          </div>
                        )
                      }

                      if (f.type === "image") {
                        const key = `${index}:${f.key}`
                        const current = fileMap[key]

                        const onPick = (picked: File | null) => {
                          if (!picked) {
                            const next = { ...fileMap }
                            delete next[key]
                            setFileMap(next)
                            return
                          }
                          const preview = URL.createObjectURL(picked)
                          setFileMap(prev => ({ ...prev, [key]: { file: picked, preview } }))
                        }

                        const storedSrc =
                          typeof item?.[f.key] === "string" && item[f.key]
                            ? (imageValueToUrl ? imageValueToUrl(item[f.key]) : item[f.key])
                            : null

                        return (
                          <div key={f.key}>
                            <Label>{f.label}</Label>
                            <div
                              className="border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:bg-muted/30"
                              onClick={() => document.getElementById(`edit-list-image-${index}-${f.key}`)?.click()}
                              onDragOver={(e) => { e.preventDefault(); e.stopPropagation() }}
                              onDrop={(e) => {
                                e.preventDefault(); e.stopPropagation()
                                const picked = e.dataTransfer.files?.[0]
                                if (picked) onPick(picked)
                              }}
                            >
                              <UploadCloud className="w-5 h-5 mx-auto mb-1" />
                              <p className="text-sm text-muted-foreground">
                                <span className="hidden sm:inline">Arrastra y suelta una imagen aquí o haz clic para seleccionar</span>
                                <span className="sm:hidden">
                                  Arrastre no disponible en algunos móviles. <strong>Haga clic aquí para subir su foto.</strong>
                                </span>
                              </p>

                              <input
                                id={`edit-list-image-${index}-${f.key}`}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                              />
                            </div>

                            {(current?.preview || storedSrc) && (
                              <div className="mt-2 rounded overflow-hidden border">
                                <img
                                  src={current?.preview || storedSrc || "/placeholder.svg"}
                                  alt="Preview"
                                  className="max-w-full h-36 object-cover"
                                />
                              </div>
                            )}
                          </div>
                        )
                      }

                      return null
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === "object" && (
            <div className="space-y-4">
              {(objectSchema?.fields || []).map((f) => {
                const v = editValue?.[f.key]

                if (f.type === "textarea") {
                  return (
                    <div key={f.key}>
                      <Label>{f.label}</Label>
                      <Textarea
                        value={v || ""}
                        onChange={(e) => setEditValue((prev: any) => ({ ...prev, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        rows={3}
                      />
                    </div>
                  )
                }

                if (f.type === "number" || f.type === "text" || !f.type) {
                  return (
                    <div key={f.key}>
                      <Label>{f.label}</Label>
                      <Input
                        type={f.type === "number" ? "number" : "text"}
                        value={v ?? ""}
                        onChange={(e) => setEditValue((prev: any) => ({ ...prev, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        min={f.type === "number" ? f.min : undefined}
                        max={f.type === "number" ? f.max : undefined}
                        step={f.type === "number" ? f.step : undefined}
                      />
                    </div>
                  )
                }

                if (f.type === "stringList") {
                  const list = Array.isArray(v) ? v : []
                  const update = (next: string[]) => setEditValue((prev: any) => ({ ...prev, [f.key]: next }))

                  return (
                    <div key={f.key}>
                      <Label>{f.label}</Label>
                      <div className="space-y-2">
                        {list.map((s, i) => (
                          <div key={i} className="flex gap-2">
                            <Input
                              value={s}
                              onChange={(e) => {
                                const next = [...list]
                                next[i] = e.target.value
                                update(next)
                              }}
                              placeholder={f.placeholder || "Elemento"}
                            />
                            <Button variant="destructive" size="sm" onClick={() => update(list.filter((_, ii) => ii !== i))}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                        <Button type="button" variant="outline" size="sm" onClick={() => update([...list, ""])}>
                          <Plus className="w-4 h-4 mr-2" />
                          Añadir elemento
                        </Button>
                      </div>
                    </div>
                  )
                }

                if (f.type === "image") {
                  const key = `obj:${f.key}`
                  const current = fileMap[key]

                  const onPick = (picked: File | null) => {
                    if (!picked) {
                      const next = { ...fileMap }
                      delete next[key]
                      setFileMap(next)
                      return
                    }
                    const preview = URL.createObjectURL(picked)
                    setFileMap(prev => ({ ...prev, [key]: { file: picked, preview } }))
                  }

                  const storedSrc =
                    typeof v === "string" && v
                      ? (imageValueToUrl ? imageValueToUrl(v) : v)
                      : null

                  return (
                    <div key={f.key}>
                      <Label>{f.label}</Label>
                      <div
                        className="border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:bg-muted/30"
                        onClick={() => document.getElementById(`edit-obj-image-${f.key}`)?.click()}
                        onDragOver={(e) => { e.preventDefault(); e.stopPropagation() }}
                        onDrop={(e) => {
                          e.preventDefault(); e.stopPropagation()
                          const picked = e.dataTransfer.files?.[0]
                          if (picked) onPick(picked)
                        }}
                      >
                        <UploadCloud className="w-5 h-5 mx-auto mb-1" />
                        <p className="text-sm text-muted-foreground">
                          <span className="hidden sm:inline">Arrastra y suelta una imagen aquí o haz clic para seleccionar</span>
                          <span className="sm:hidden">
                            Arrastre no disponible en algunos móviles. <strong>Haga clic aquí para subir su foto.</strong>
                          </span>
                        </p>

                        <input
                          id={`edit-obj-image-${f.key}`}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                        />
                      </div>

                      {(current?.preview || storedSrc) && (
                        <div className="mt-2 rounded overflow-hidden border">
                          <img
                            src={current?.preview || storedSrc || "/placeholder.svg"}
                            alt="Preview"
                            className="max-w-full h-36 object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )
                }

                return null
              })}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isUploading}>Cancelar</Button>
          <Button onClick={handleSave} disabled={isUploading || (type === "image" && !file && !value)}>
            {isUploading ? (progress !== null ? `Subiendo… ${progress}%` : "Subiendo…") : "Guardar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
