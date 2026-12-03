import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second preview server run beside the main dev server (it sets NEXT_DIST_DIR).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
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
