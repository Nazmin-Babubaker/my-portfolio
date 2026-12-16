import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    qualities: [75, 80, 85],
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    deviceSizes: [640, 750, 828, 1080],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
