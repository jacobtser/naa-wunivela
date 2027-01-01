import type { NextConfig } from "next";

// BASE_PATH lets the same build run at a domain's root (your own domain, the
// Render preview) or under /naa-wunivela (GitHub Pages project address).
// SITE_URL is the full public address, used for links, the sitemap and sharing cards.
const basePath = process.env.BASE_PATH || "";
const siteUrl = process.env.SITE_URL || "https://jacobtser.github.io/naa-wunivela";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: siteUrl },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
