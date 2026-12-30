/** @type {import('next').NextConfig} */
const nextConfig = {
  /** Студия живёт на академии: https://code1618.net/studio */
  basePath: "/studio",
  /** Древовидное подключение тяжёлых пакетов — меньше JS при навигации */
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  /** Сборка Docker: `frontend/Dockerfile` копирует `.next/standalone` */
  output: "standalone",
  /** Ускоряет `next build` на слабом VPS (lint отдельно: `npm run lint`) */
  eslint: {
    ignoreDuringBuilds: true,
  },
  /**
   * Только для `next dev` без --turbo. Turbopack эти опции не применяет — для стабильности на Windows
   * используйте обычный `npm run dev` (см. .env.development WATCHPACK_POLLING).
   */
  webpack: (config, { dev }) => {
    if (dev) {
      const poll = process.env.WATCHPACK_POLLING === "true";
      config.watchOptions = {
        ...config.watchOptions,
        followSymlinks: false,
        ignored: [
          "**/node_modules/**",
          "**/.git/**",
          "**/.next/**",
        ],
        ...(poll ? { poll: 1000 } : {}),
      };
    }
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "code1618.net" },
      { protocol: "https", hostname: "**.code1618.net" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
  async headers() {
    return [
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/studio/" },
        ],
      },
      {
        source: "/manifest.json",
        headers: [{ key: "Content-Type", value: "application/manifest+json" }],
      },
      {
        source: "/videos/:path*",
        headers: [
          /** Снижает шанс сбоев кэша/диапазонов в части браузеров при больших mp4 */
          { key: "Accept-Ranges", value: "bytes" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              process.env.NODE_ENV === "development"
                ? "frame-ancestors 'self' http://localhost:3300 http://127.0.0.1:3300 https://web.telegram.org https://webk.telegram.org https://webz.telegram.org https://telegram.org; base-uri 'self'; form-action 'self'; object-src 'none'"
                : "frame-ancestors 'self' https://web.telegram.org https://webk.telegram.org https://webz.telegram.org https://telegram.org; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
