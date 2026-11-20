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
        destination: "https://salon-aura.aurashinecrm.com/login",
        permanent: false,
      },
      {
        source: "/tools",
        destination: "/calculators",
        permanent: true,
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
