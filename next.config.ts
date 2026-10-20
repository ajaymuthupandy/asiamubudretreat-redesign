import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One modern format only: every image is stored once per width instead of twice (AVIF + WebP),
    // which halves Vercel's image transformations and cache storage.
    formats: ["image/webp"],
    // Source photos top out at 1280px, so larger variants would only re-encode the same pixels.
    deviceSizes: [640, 828, 1080, 1280],
    imageSizes: [64, 128, 256, 384],
    // A single quality level, so ?q= can't be used to create extra variants.
    qualities: [75],
    // Cache optimised images for a year so Vercel does not re-transform them.
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
