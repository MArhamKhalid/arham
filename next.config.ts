import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const BLOB_HOST = "fixgb722hqrzd81f.public.blob.vercel-storage.com"; // this project's Vercel Blob store

// Pages are prerendered, so a per-request nonce isn't possible and inline scripts
// (Next.js itself, JSON-LD) need 'unsafe-inline'. External scripts are still blocked.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com",
  `img-src 'self' data: blob: https://${BLOB_HOST} https://*.steamstatic.com`,
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: BLOB_HOST },
      { protocol: "https", hostname: "**.steamstatic.com" },
    ],
  },
  compiler: {
    removeConsole: { exclude: ["error", "warn"] }, // production mein console.log hat jayenge
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/api/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
  return [
    {
      source: "/:path*",
      has: [{ type: "host", value: "arhamkhalid.vercel.app" }],
      destination: "https://arhamkhalid.com/:path*",
      permanent: true,
    },
  ];
},
};

export default nextConfig;