import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "imagedelivery.net",
        pathname: "/xaKlCos5cTg_1RWzIu_h-A/**",
      },
    ],
  },
};

export default nextConfig;
