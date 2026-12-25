import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheMaxMemorySize: 10 * 1024 * 1024,
  experimental: {
    cpus: 1,
    imgOptConcurrency: 1,
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
