import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "866t99gbj9.ufs.sh",
      },
    ],
  },
};

export default nextConfig;
