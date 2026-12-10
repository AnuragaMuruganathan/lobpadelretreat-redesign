import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Images are pre-resized to WebP (720 / 1440 widths) in public/images and served
  // with a hand-written srcset, so the Vercel Image Optimization quota is never used.
  images: {
    unoptimized: true,
  },
  // One small stylesheet (~8 KB): inline it so first paint needs no extra request.
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
