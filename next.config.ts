import type { NextConfig } from "next";

// Content-Security-Policy: the browser may only load code, fonts, images, embeds and connections from this
// allow-list. Even if someone injected a script, it could not load code from or send data to other sites.
// Each entry exists for a reason: Google Fonts, the YouTube and Instagram embeds in Updates, and the
// Gemini live voice call (WebSocket + a microphone worklet built from a blob).
const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' blob:${dev ? " 'unsafe-eval'" : ""}`, // Next.js needs inline scripts for hydration
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  `connect-src 'self' https://generativelanguage.googleapis.com wss://generativelanguage.googleapis.com${dev ? " ws: http:" : ""}`,
  "frame-src https://www.youtube-nocookie.com https://www.instagram.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

// Browser security headers for every page.
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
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
