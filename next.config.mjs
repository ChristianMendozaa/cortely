/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true },

  async rewrites() {
    const AUTH = process.env.NEXT_PUBLIC_BACKEND_AUTH_URL;
    const PAGES = process.env.NEXT_PUBLIC_BACKEND_URL;

    return [
      { source: "/api/auth/:path*", destination: `${AUTH}/:path*` },
      { source: "/api/pages", destination: `${PAGES}/pages` },
      { source: "/api/pages/:path*", destination: `${PAGES}/:path*` },
      { source: "/api/nicknames/:path*", destination: `${PAGES}/nicknames/:path*` },
      { source: "/api/events/:path*", destination: `${PAGES}/events/:path*` },
    ];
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
    ];
  },
};

export default nextConfig;
