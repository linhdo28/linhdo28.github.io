import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pure static files in out/, hosted by GitHub Pages.
  output: "export",
  // "/portfolio" for a project site, empty for <user>.github.io. Set by CI.
  basePath: process.env.PAGES_BASE_PATH ?? "",
  // Emits en/index.html, which every static host resolves.
  trailingSlash: true,
  // Two root layouts (one per language) need a standalone 404 page.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
