// components/suscriptions/paywall-modal.tsx
"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, MessageCircle } from "lucide-react"

type PaywallModalProps = {
  open: boolean
  onClose?: () => void
  phoneE164: string
  infoText?: string
}

export default function PaywallModal({ open, onClose, phoneE164, infoText }: PaywallModalProps) {
  const handleOpenChange = React.useCallback(
    (nextOpen: boolean) => {
      // SOLO cerrar cuando pase a false (evita pasar ref a hijos raros)
      if (!nextOpen) onClose?.()
    },
    [onClose]
  )

  const openWhatsApp = React.useCallback(() => {
    const msg =
      "¡Hola! Quiero activar o renovar mi suscripción en Crea Tendencia. ¿Me ayudan por favor?"
    const url = `https://wa.me/${phoneE164.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`
    window.open(url, "_blank", "noopener,noreferrer")
  }, [phoneE164])

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {/* NO uses asChild aquí. Deja que Radix maneje refs internamente */}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Activa tu suscripción</DialogTitle>
          <DialogDescription>
            Para crear páginas nuevas o continuar, necesitas tener una suscripción activa.
          </DialogDescription>
        </DialogHeader>

        {infoText && (
          <Alert className="mb-2">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{infoText}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            Escríbenos por WhatsApp y te activamos en minutos. Si ya activaste, vuelve a esta
            pestaña y se actualizará automáticamente.
          </p>
        </div>

        <DialogFooter className="flex items-center justify-between gap-2 sm:justify-end">
          <Button variant="outline" onClick={onClose}>Cerrar</Button>
          <Button onClick={openWhatsApp}>
            <MessageCircle className="w-4 h-4 mr-2" />
            Contactar por WhatsApp
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
