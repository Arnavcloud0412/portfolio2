import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Dev: don’t keep optimized variants for weeks after you swap files in /public.
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
