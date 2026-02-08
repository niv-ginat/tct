import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/tct",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
