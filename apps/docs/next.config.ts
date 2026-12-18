import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
