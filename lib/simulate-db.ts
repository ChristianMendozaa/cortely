// Simulación de base de datos no relacional con localStorage
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
}

export interface Site {
  id: string
  ownerId: string
  nickname: string
  template: "simple-v1" | "mei-hoff-v1" | "lawyer-v1" | "law-firm-v1" | "content-creator-v1" // Added content-creator-v1 to template types
  status: "draft" | "published" | "paused"
  data: {
    name: string
    description: string
    whatsapp?: string
    social?: {
      instagram?: string
      facebook?: string
      twitter?: string
      linkedin?: string // Added LinkedIn for lawyer template
    }
    creatorName?: string
    tagline?: string
    heroTitle?: string
    heroSubtitle?: string
    heroImage?: string
    niche?: string
    aboutTitle?: string
    aboutBio?: string
    valueProposition?: string
    milestones?: string[]
    channels?: Array<{
      platform: string
      handle: string
      followers: string
      views: string
      url: string
      icon: string
    }>
    featuredContent?: Array<{
      type: string
      title: string
      url: string
      thumbnail: string
      views: string
    }>
    services?: Array<{
      title: string
      price: string
      currency: string
      includes: string[]
    }>
    whatsappNumber?: string
    email?: string
    location?: string
    content: {
      hero: {
        title: string
        subtitle: string
        ctaText: string
        ctaWhatsapp: string
        backgroundImage?: string
        profileImage?: string // Added profile image for lawyer template
        slogan?: string // Added slogan for lawyer template
        description?: string // Added description for law-firm-v1
        ctaPrimary?: string // Added ctaPrimary for law-firm-v1
        ctaSecondary?: string // Added ctaSecondary for law-firm-v1
        metrics?: Array<{
          // Added metrics for law-firm-v1
          number: string
          label: string
        }>
      }
      about?: {
        title: string
        content: string
        image?: string
      }
      profile?: {
        // Added profile section for lawyer template
        title: string
        biography: string
        education: Array<{
          degree: string
          institution: string
          year: string
        }>
        certifications: Array<{
          name: string
          institution: string
          year: string
        }>
        membership: {
          college: string
          number: string
          since: string
        }
      }
      practiceAreas?: {
        // Added practiceAreas for law-firm-v1
        title: string
        subtitle: string
        areas: Array<{
          id: string
          title: string
          description: string
          icon: string
        }>
      }
      industries?: {
        // Added industries for law-firm-v1
        title: string
        subtitle: string
        sectors: Array<{
          id: string
          name: string
          description: string
        }>
      }
      team?: {
        // Added team for law-firm-v1
        title: string
        subtitle: string
        members: Array<{
          id: string
          name: string
          position: string
          specialty: string
          credentials: string
          image: string
          bio: string
        }>
      }
      successCases?: {
        // Added successCases for law-firm-v1
        title: string
        subtitle: string
        cases: Array<{
          id: string
          title: string
          description: string
          impact: string
          year: string
        }>
      }
      recognition?: {
        // Added recognition for law-firm-v1
        title: string
        awards: Array<{
          id: string
          title: string
          description: string
          year: string
        }>
        memberships: string[]
      }
      clients?: {
        // Added clients for law-firm-v1
        title: string
        description: string
        logos: Array<{
          name: string
          logo: string
        }>
        note: string
      }
      publications?: {
        // Added publications for law-firm-v1
        title: string
        items: Array<{
          id: string
          title: string
          type: string
          publication: string
          date: string
          url: string
        }>
      }
      faq?: {
        // Added faq for law-firm-v1
        title: string
        items: Array<{
          id: string
          question: string
          answer: string
        }>
      }
      services?: {
        title: string
        items?: Array<{
          id: string
          title: string
          description: string
          price?: string
          image?: string
        }>
        categories?: Array<{
          // Added categories for lawyer services
          id: string
          title: string
          description: string
          scope: string[]
        }>
      }
      testimonials?: {
        // Added testimonials section for lawyer template
        title: string
        items: Array<{
          id: string
          name: string
          case?: string // Made case optional for law-firm-v1
          company?: string // Added company for law-firm-v1
          testimonial: string
          rating: number
        }>
      }
      awards?: {
        // Added awards section for lawyer template
        title: string
        items: Array<{
          id: string
          title: string
          description: string
          year: string
          image: string
        }>
      }
      contact: {
        title: string
        subtitle?: string // Added subtitle for law-firm-v1
        phone?: string // Added phone for law-firm-v1
        whatsapp: string
        address?: string
        email?: string
        hours?: string // Added hours for law-firm-v1
        mapUrl?: string // Added map URL for lawyer template
        formFields?: {
          // Added form fields for lawyer template
          name: string
          company?: string // Added company for law-firm-v1
          email: string
          phone: string
          subject: string
          message: string
          privacy: string
        }
      }
      legal?: {
        // Added legal section for lawyer template
        legalNotice: string
        privacyPolicy: string
        collegeNumber: string
        fees: string
        lastUpdated: string
      }
      footer?: {
        // Added footer for law-firm-v1
        legalNotice: string
        privacyPolicy: string
        termsOfService: string
        collegeInfo: string
        disclaimer: string
        lastUpdated: string
      }
    }
  }
  trialEndsAt?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Subscription {
  userId: string
  plan: "page" | "page+chatbot" | "custom"
  status: "trial" | "active" | "expired"
  trialEndsAt?: Date
  activatedAt?: Date
  createdAt: Date
}

export interface Event {
  id: string
  siteId: string
  type: "view" | "whatsapp_click" | "created" | "published" | "paused"
  timestamp: Date
  payload?: Record<string, any>
}

class SimulateDB {
  private getStorageKey(collection: string): string {
    return `saas_db_${collection}`
  }

  private loadCollection<T>(collection: string): T[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(this.getStorageKey(collection))
    return data
      ? JSON.parse(data, (key, value) => {
          // Convertir strings de fecha de vuelta a Date objects
          if (key.endsWith("At") || key.endsWith("Date") || key === "timestamp") {
            return new Date(value)
          }
          return value
        })
      : []
  }

  private saveCollection<T>(collection: string, data: T[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem(this.getStorageKey(collection), JSON.stringify(data))
  }

  // Users CRUD
  createUser(user: Omit<User, "id" | "createdAt">): User {
    const users = this.loadCollection<User>("users")
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    users.push(newUser)
    this.saveCollection("users", users)
    return newUser
  }

  getUserById(id: string): User | null {
    const users = this.loadCollection<User>("users")
    return users.find((u) => u.id === id) || null
  }

  getUserByEmail(email: string): User | null {
    const users = this.loadCollection<User>("users")
    return users.find((u) => u.email === email) || null
  }

  updateUser(id: string, updates: Partial<User>): User | null {
    const users = this.loadCollection<User>("users")
    const index = users.findIndex((u) => u.id === id)
    if (index === -1) return null

    users[index] = { ...users[index], ...updates }
    this.saveCollection("users", users)
    return users[index]
  }

  // Sites CRUD
  createSite(site: Omit<Site, "id" | "createdAt" | "updatedAt">): Site {
    const sites = this.loadCollection<Site>("sites")
    const newSite: Site = {
      ...site,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    sites.push(newSite)
    this.saveCollection("sites", sites)
    return newSite
  }

  getSiteById(id: string): Site | null {
    const sites = this.loadCollection<Site>("sites")
    return sites.find((s) => s.id === id) || null
  }

  getSiteByNickname(nickname: string): Site | null {
    const sites = this.loadCollection<Site>("sites")
    return sites.find((s) => s.nickname === nickname) || null
  }

  getSitesByOwner(ownerId: string): Site[] {
    const sites = this.loadCollection<Site>("sites")
    return sites.filter((s) => s.ownerId === ownerId)
  }

  updateSite(id: string, updates: Partial<Site>): Site | null {
    const sites = this.loadCollection<Site>("sites")
    const index = sites.findIndex((s) => s.id === id)
    if (index === -1) return null

    sites[index] = { ...sites[index], ...updates, updatedAt: new Date() }
    this.saveCollection("sites", sites)
    return sites[index]
  }

  deleteSite(id: string): boolean {
    const sites = this.loadCollection<Site>("sites")
    const index = sites.findIndex((s) => s.id === id)
    if (index === -1) return false

    sites.splice(index, 1)
    this.saveCollection("sites", sites)
    return true
  }

  // Subscriptions CRUD
  createSubscription(subscription: Omit<Subscription, "createdAt">): Subscription {
    const subscriptions = this.loadCollection<Subscription>("subscriptions")
    const newSubscription: Subscription = {
      ...subscription,
      createdAt: new Date(),
    }
    subscriptions.push(newSubscription)
    this.saveCollection("subscriptions", subscriptions)
    return newSubscription
  }

  getSubscriptionByUserId(userId: string): Subscription | null {
    const subscriptions = this.loadCollection<Subscription>("subscriptions")
    return subscriptions.find((s) => s.userId === userId) || null
  }

  updateSubscription(userId: string, updates: Partial<Subscription>): Subscription | null {
    const subscriptions = this.loadCollection<Subscription>("subscriptions")
    const index = subscriptions.findIndex((s) => s.userId === userId)
    if (index === -1) return null

    subscriptions[index] = { ...subscriptions[index], ...updates }
    this.saveCollection("subscriptions", subscriptions)
    return subscriptions[index]
  }

  // Events CRUD
  createEvent(event: Omit<Event, "id" | "timestamp">): Event {
    const events = this.loadCollection<Event>("events")
    const newEvent: Event = {
      ...event,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    }
    events.push(newEvent)
    this.saveCollection("events", events)
    return newEvent
  }

  getEventsBySite(siteId: string, limit?: number): Event[] {
    const events = this.loadCollection<Event>("events")
    const siteEvents = events
      .filter((e) => e.siteId === siteId)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())

    return limit ? siteEvents.slice(0, limit) : siteEvents
  }

  // Utility methods
  isNicknameAvailable(nickname: string): boolean {
    const reservedNicknames = [
      "admin",
      "api",
      "www",
      "app",
      "dashboard",
      "auth",
      "login",
      "register",
      "signup",
      "signin",
      "pricing",
      "about",
      "contact",
      "help",
      "support",
      "blog",
      "news",
      "legal",
      "privacy",
      "terms",
      "cookies",
      "sitemap",
    ]

    if (reservedNicknames.includes(nickname.toLowerCase())) {
      return false
    }

    return !this.getSiteByNickname(nickname)
  }

  generateNicknameSuggestions(baseNickname: string): string[] {
    const suggestions: string[] = []
    const base = baseNickname.toLowerCase().replace(/[^a-z0-9]/g, "")

    for (let i = 1; i <= 5; i++) {
      const suggestion = `${base}${i}`
      if (this.isNicknameAvailable(suggestion)) {
        suggestions.push(suggestion)
      }
    }

    // Agregar variaciones con palabras comunes
    const suffixes = ["pro", "oficial", "page", "site"]
    for (const suffix of suffixes) {
      const suggestion = `${base}-${suffix}`
      if (this.isNicknameAvailable(suggestion) && suggestions.length < 5) {
        suggestions.push(suggestion)
      }
    }

    return suggestions.slice(0, 5)
  }

  // Seed data para desarrollo
  seedData(): void {
    // Solo hacer seed si no hay datos
    if (this.loadCollection<User>("users").length > 0) return

    // Usuario de ejemplo
    const user = this.createUser({
      name: "Usuario Demo",
      email: "demo@ejemplo.com",
      avatar: "/diverse-avatars.png",
    })

    // Suscripción de prueba
    this.createSubscription({
      userId: user.id,
      plan: "page",
      status: "trial",
      trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
    })

    // Sitio de ejemplo
    const site = this.createSite({
      ownerId: user.id,
      nickname: "demo-negocio",
      template: "simple-v1",
      status: "published",
      data: {
        name: "Mi Negocio Demo",
        description: "Un ejemplo de página personalizada",
        whatsapp: "+1234567890",
        social: {
          instagram: "@minegocio",
          facebook: "minegocio",
        },
        content: {
          hero: {
            title: "Bienvenido a Mi Negocio",
            subtitle: "Ofrecemos los mejores productos y servicios",
            ctaText: "Contactar por WhatsApp",
            ctaWhatsapp: "+1234567890",
            backgroundImage: "/hero-background.jpg",
          },
          about: {
            title: "Sobre Nosotros",
            content: "Somos una empresa comprometida con la excelencia y la satisfacción del cliente.",
            image: "/about-image.jpg",
          },
          services: {
            title: "Nuestros Servicios",
            items: [
              {
                id: "1",
                title: "Servicio Premium",
                description: "Descripción del servicio premium",
                price: "$99",
                image: "/service-1.jpg",
              },
              {
                id: "2",
                title: "Servicio Básico",
                description: "Descripción del servicio básico",
                price: "$49",
                image: "/service-2.jpg",
              },
            ],
          },
          contact: {
            title: "Contáctanos",
            whatsapp: "+1234567890",
            address: "Calle Ejemplo 123, Ciudad",
            email: "contacto@minegocio.com",
          },
        },
      },
    })

    // Eventos de ejemplo
    this.createEvent({
      siteId: site.id,
      type: "view",
      payload: { userAgent: "Demo Browser" },
    })

    this.createEvent({
      siteId: site.id,
      type: "whatsapp_click",
      payload: { section: "hero" },
    })
  }
}

export const db = new SimulateDB()

// Inicializar datos de ejemplo en desarrollo
if (typeof window !== "undefined") {
  db.seedData()
}
