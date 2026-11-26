import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["better-sqlite3"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.aurashinecrm.com" }],
        destination: "https://aurashinecrm.com/:path*",
        statusCode: 301,
      },
      {
        source: "/login",
        destination: "https://srv2150597.hstgr.cloud/login",
        permanent: false,
      },
      {
        source: "/tools",
        destination: "/calculators",
        permanent: true,
      },
      {
        source: "/booking",
        destination: "/features/appointments",
        permanent: true,
      },
      {
        source: "/pos",
        destination: "/features/billing",
        permanent: true,
      },
      {
        source: "/whatsapp-marketing",
        destination: "/features/marketing-ai",
        permanent: true,
      },
      {
        source: "/staff-management",
        destination: "/features/staff-management",
        permanent: true,
      },
      {
        source: "/inventory",
        destination: "/features/inventory",
        permanent: true,
      },
      {
        source: "/features/multi-location",
        destination: "/salon-chain-software",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|png|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(offline-sw\\.js|ngsw-worker\\.js|sw\\.js)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
          },
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
        ],
      },
      {
        source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  allowedDevOrigins: ["192.168.1.101"],
  turbopack: {
    root: appDir,
  },
  experimental: {
    cpus: 2,
    staticGenerationRetryCount: 3,
    staticGenerationMaxConcurrency: 4,
    staticGenerationMinPagesPerWorker: 75,
  },
};

export default nextConfig;
