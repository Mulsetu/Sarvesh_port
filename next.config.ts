import type { NextConfig } from "next";

// Browser security headers for every page. (No Content-Security-Policy yet: the voice call, YouTube and
// Instagram embeds need a careful allow-list, so test one before adding it.)
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false, // never ship readable source to browsers
  ...(process.env.PREVIEW_EXPORT ? {} : { headers: async () => [{ source: "/:path*", headers: securityHeaders }] }),
  // PREVIEW_EXPORT=1 builds a static copy (no AI assistant) for previewing; normal builds are for Vercel.
  ...(process.env.PREVIEW_EXPORT ? { output: "export" as const, assetPrefix: "./", images: { unoptimized: true } } : {}),
};

export default nextConfig;
