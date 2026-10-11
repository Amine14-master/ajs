import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export", // Commented out to allow API routes (server-side code)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
