import type { NextConfig } from "next";
const nextConfig: NextConfig = { poweredByHeader: false, agentRules: false, experimental: { agentUpgrade: false }, turbopack: { root: process.cwd() }, devIndicators: false };
export default nextConfig;
