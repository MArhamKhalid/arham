import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "**.steamstatic.com" },
    ],
  },
  compiler: {
    removeConsole: { exclude: ["error", "warn"] }, // production mein console.log hat jayenge
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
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