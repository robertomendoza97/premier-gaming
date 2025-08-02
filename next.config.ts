import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [{ hostname: "www.slothino.com", protocol: "https" }]
  }
};

export default nextConfig;
