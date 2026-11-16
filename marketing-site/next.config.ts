import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.aurashinecrm.com" }],
        destination: "https://aurashinecrm.com/:path*",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/login",
        destination: "https://salon-aura.aurashinecrm.com/login",
      },
      {
        source: "/dashboard/:path*",
        destination: "https://salon-aura.aurashinecrm.com/dashboard/:path*",
      },
      {
        source: "/api/v1/:path*",
        destination: "https://salon-aura.aurashinecrm.com/api/v1/:path*",
      },
      {
        source: "/api/auth/:path*",
        destination: "https://salon-aura.aurashinecrm.com/api/auth/:path*",
      },
      {
        source: "/:file(chunk-[^/]+\\.js|main-[^/]+\\.js|styles-[^/]+\\.css|manifest\\.webmanifest)",
        destination: "https://salon-aura.aurashinecrm.com/:file",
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
