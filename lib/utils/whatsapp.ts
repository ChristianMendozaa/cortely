// Utilidades para generar enlaces de WhatsApp con mensajes prellenados

export interface WhatsAppMessageData {
  phone: string
  plan?: "page" | "page+chatbot" | "custom"
  email?: string
  nickname?: string
  customMessage?: string
}

export function generateWhatsAppLink(data: WhatsAppMessageData): string {
  const baseUrl = "https://wa.me/"
  const phone = data.phone.replace(/[^\d]/g, "") // Solo números

  let message = ""

  if (data.customMessage) {
    message = data.customMessage
  } else if (data.plan) {
    const planNames = {
      page: "Página Web",
      "page+chatbot": "Página Web + Chatbot",
      custom: "Solución a Medida",
    }

    message = `¡Hola! Quiero activar mi plan *${planNames[data.plan]}*`

    if (data.email) {
      message += `\n\n📧 Email: ${data.email}`
    }

    if (data.nickname) {
      message += `\n🌐 Nickname: ${data.nickname}`
    }

    message += "\n\n¡Gracias!"
  }

  const encodedMessage = encodeURIComponent(message)
  return `${baseUrl}${phone}?text=${encodedMessage}`
}

export function openWhatsApp(data: WhatsAppMessageData): void {
  const link = generateWhatsAppLink(data)
  window.open(link, "_blank")
}

export function openWhatsAppPayment(plan: "page" | "page+chatbot", email: string, nickname: string): void {
  const data: WhatsAppMessageData = {
    phone: BUSINESS_WHATSAPP.sales,
    plan,
    email,
    nickname,
  }
  openWhatsApp(data)
}

export function openWhatsAppCustom(email: string, nickname: string): void {
  const customMessage = `¡Hola! Me interesa el plan *A Medida*.

📧 Email: ${email}
🌐 Nickname: ${nickname}

¿Podrían contarme más sobre las opciones disponibles y hacer una cotización personalizada?

¡Gracias!`

  const data: WhatsAppMessageData = {
    phone: BUSINESS_WHATSAPP.sales,
    customMessage,
  }
  openWhatsApp(data)
}

// Números de WhatsApp del negocio (configurables)
export const BUSINESS_WHATSAPP = {
  sales: "+59175074999", // Número para ventas
  support: "+59175074999", // Número para soporte
}
