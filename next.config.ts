import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    // Replace all lucide-react imports with Phosphor Thin shim.
    // Applies to ejected shadcn/ui components and any other lucide consumer.
    config.resolve.alias["lucide-react"] = path.resolve("./lib/lucide-shim.ts");
    return config;
  },
  turbopack: {},
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "nematperfumes.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
    ],
  },
};

export default nextConfig;
