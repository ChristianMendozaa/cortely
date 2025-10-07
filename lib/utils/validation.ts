// Utilidades de validación

// Palabras/paths reservados del sistema (en minúsculas)
export const RESERVED = new Set<string>([
  // carpetas/paths internas
  "app", "auth", "pricing", "onboarding", "billing", "sites",
  // APIs y next internals
  "api", "_next",
  // archivos raíz comunes
  "favicon.ico", "robots.txt", "sitemap.xml", "manifest.json",
  // estáticos/prefs
  "static", "assets", "images",
  // legacy prefix (por si venías de /s/:nick)
  "s",
])

/** Normaliza: minúsculas y solo [a-z0-9-] */
export function normalizeNickname(value: string) {
  return (value || "").toLowerCase().replace(/[^a-z0-9-]/g, "")
}

export function validateNickname(rawNickname: string): {
  isValid: boolean
  error?: string
} {
  const nickname = normalizeNickname(rawNickname)

  // Debe tener entre 3 y 20 caracteres
  if (nickname.length < 3 || nickname.length > 20) {
    return {
      isValid: false,
      error: "El nickname debe tener entre 3 y 20 caracteres",
    }
  }

  // Solo minúsculas, números y guiones
  const validPattern = /^[a-z0-9-]+$/
  if (!validPattern.test(nickname)) {
    return {
      isValid: false,
      error: "Solo se permiten minúsculas, números y guiones",
    }
  }

  // No puede empezar o terminar con guión
  if (nickname.startsWith("-") || nickname.endsWith("-")) {
    return {
      isValid: false,
      error: "No puede empezar o terminar con guión",
    }
  }

  // No puede tener guiones consecutivos
  if (nickname.includes("--")) {
    return {
      isValid: false,
      error: "No puede tener guiones consecutivos",
    }
  }

  // Reservados/peligrosos
  if (RESERVED.has(nickname) || nickname.startsWith("api") || nickname.startsWith("_next")) {
    return {
      isValid: false,
      error: "Este nombre no esta disponible",
    }
  }

  return { isValid: true }
}

export function validateEmail(email: string): {
  isValid: boolean
  error?: string
} {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email)) {
    return {
      isValid: false,
      error: "Email inválido",
    }
  }

  return { isValid: true }
}

export function validateWhatsApp(phone: string): {
  isValid: boolean
  error?: string
} {
  // Remover espacios y caracteres especiales excepto +
  const cleanPhone = phone.replace(/[^\d+]/g, "")

  // Debe empezar con + y tener al menos 10 dígitos
  if (!cleanPhone.startsWith("+") || cleanPhone.length < 11) {
    return {
      isValid: false,
      error: "Debe incluir código de país (ej: +52 1234567890)",
    }
  }

  return { isValid: true }
}
