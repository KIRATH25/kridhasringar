import type { NextConfig } from "next";

/**
 * GitHub Pages: a static export served from https://kirath25.github.io/kridhasringar/
 * PAGES_BASE_PATH is set by the deploy workflow (.github/workflows/deploy.yml); local `npm run dev` runs at the root.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // lets phones on the same Wi-Fi load the dev server (npm run dev)
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // static hosting has no image server: images are already optimised WebP (scripts/prepare-assets.py)
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
  },
};

export default nextConfig;
