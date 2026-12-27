import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const projectDirectory = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  outputFileTracingRoot: projectDirectory,
  trailingSlash: true,
  async redirects() {
    // Old language-switch links pointed to standalone pages that never shipped.
    return [
      { source: "/contact-us/", destination: "/#contact", permanent: false },
      { source: "/contact-us/en/", destination: "/en/#contact", permanent: false },
      { source: "/contact-us/vi/", destination: "/vi/#contact", permanent: false }
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" }
    ];
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:asset*.(webp|avif|png|jpg|jpeg|svg|woff|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }]
      },
      {
        source: "/(robots.txt|ads.txt|sitemap.xml)",
        headers: [{ key: "Cache-Control", value: "public, max-age=300, stale-while-revalidate=3600" }]
      }
    ];
  },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
