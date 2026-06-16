import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // add picsum images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
};
export default nextConfig;
