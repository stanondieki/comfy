import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Catalogue/orders change from the admin panel, so pages render per request.
  images: { formats: ["image/avif", "image/webp"] },
  experimental: { serverActions: { bodySizeLimit: "8mb" } },
};

export default nextConfig;
