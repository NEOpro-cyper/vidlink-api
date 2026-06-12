import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enables standalone output for VPS/docker deployment
  // Remove this line if you only deploy to Vercel
  output: "standalone",
};

export default nextConfig;
