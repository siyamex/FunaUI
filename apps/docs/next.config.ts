import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    externalDir: true,
  },
  transpilePackages: [
    "@funaui/core",
    "@funaui/themes",
    "@funaui/icons",
    "@funaui/motion",
    "@funaui/react",
    "@funaui/templates",
    "@funaui/lab",
  ],
};

export default nextConfig;
