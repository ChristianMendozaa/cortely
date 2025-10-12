/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },

  async rewrites() {
    const AUTH = process.env.NEXT_PUBLIC_BACKEND_AUTH_URL
    const PAGES = process.env.NEXT_PUBLIC_BACKEND_URL
    const CHATBOT = process.env.NEXT_PUBLIC_BACKEND_CHATBOT_URL
    const SUBS = process.env.NEXT_PUBLIC_SUBSCRIPTIONS_API // ← tu service de suscripciones

    return [
      // ----- AUTH service -----
      { source: "/api/auth/session/:path*", destination: `${AUTH}/auth/session/:path*` },
      { source: "/api/auth/email/:path*",   destination: `${AUTH}/auth/email/:path*` },
      { source: "/api/auth/google/:path*",  destination: `${AUTH}/auth/google/:path*` },
      { source: "/api/auth/token/:path*",   destination: `${AUTH}/auth/token/:path*` },
      { source: "/api/auth/users/:path*",   destination: `${AUTH}/users/:path*` },

      // ----- PAGES service -----
      { source: "/api/pages",               destination: `${PAGES}/pages` },
      { source: "/api/pages/:path*",        destination: `${PAGES}/:path*` },
      { source: "/api/nicknames/:path*",    destination: `${PAGES}/public/nicknames/:path*` },
      { source: "/api/events/:path*",       destination: `${PAGES}/events/:path*` },

      // ----- CHATBOT service -----
      { source: "/api/chatbot/activate",    destination: `${CHATBOT}/chatbot/activate` },
      { source: "/api/chatbot/deactivate",  destination: `${CHATBOT}/chatbot/deactivate` },
      { source: "/api/chatbot/chat",        destination: `${CHATBOT}/chat` },

      // ----- SUBSCRIPTIONS service ----- ✅ NUEVO
      // Deja este rewrite si NO quieres usar NEXT_PUBLIC_SUBSCRIPTIONS_API directamente en el front.
      { source: "/api/subscriptions/:path*", destination: `${SUBS}/subscriptions/:path*` },
    ]
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
        ],
      },
    ]
  },
}

export default nextConfig
