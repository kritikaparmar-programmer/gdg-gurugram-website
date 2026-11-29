import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a fully static site into /out that any static host can serve.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
