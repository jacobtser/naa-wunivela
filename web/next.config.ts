import type { NextConfig } from "next";

// BASE_PATH lets the same build run at the domain root (Render preview)
// or under /naa-wunivela (GitHub Pages project site).
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  reactStrictMode: true,
};

export default nextConfig;
