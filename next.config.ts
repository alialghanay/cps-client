import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
  },
  images: {
    domains: ["192.168.43.54"],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.43.54",
        port: "8000",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
