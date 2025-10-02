/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },

  // 🔁 Reescribe /api/* a tu backend (mejor para cookies httpOnly y evita CORS)
  async rewrites() {
    const backend =
      process.env.NEXT_PUBLIC_BACKEND_AUTH_URL;

    return [
      {
        source: "/api/:path*",
        destination: `${backend}/:path*`,
      },
    ];
  },

  // 🛡️ Ayuda con popups de Firebase (evita bloqueos por COOP/COEP)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
        ],
      },
    ];
  },
};

export default nextConfig;
