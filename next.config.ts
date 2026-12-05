import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PREVIEW_EXPORT=1 builds a static copy (no AI assistant) for previewing; normal builds are for Vercel.
  ...(process.env.PREVIEW_EXPORT ? { output: "export" as const, assetPrefix: "./", images: { unoptimized: true } } : {}),
};

export default nextConfig;
