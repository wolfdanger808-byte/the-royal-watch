import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/the-royal-watch",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
