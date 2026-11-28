import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 640, 768, 1024, 1280, 1536, 1920, 2560],
  },
  poweredByHeader: false,
  devIndicators: false,
};

export default nextConfig;
