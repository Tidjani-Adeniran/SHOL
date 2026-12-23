import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

console.log("[Hostinger Next config]", {
  output: nextConfig.output,
  distDir: nextConfig.distDir ?? ".next",
  cwd: process.cwd(),
});

export default nextConfig;
