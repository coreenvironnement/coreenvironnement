import path from "path";
import { fileURLToPath } from "url";
import type { NextConfig } from "next";

import { IMAGE_LEGACY_REDIRECTS } from "./lib/media/image-legacy-redirects";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              'camera=(), microphone=(), geolocation=(self), payment=(self "https://js.stripe.com")',
          },
        ],
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 256, 300, 384],
    qualities: [60, 70, 75],
  },
  async redirects() {
    return [
      {
        source: "/location-benne/paris",
        destination: "/location-benne/75-paris",
        permanent: true,
      },
      ...IMAGE_LEGACY_REDIRECTS,
    ];
  },
};

export default nextConfig;
