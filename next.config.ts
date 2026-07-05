import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the app to load OpenStreetMap iframes in development
  // and prepare for future image/API domains
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tile.openstreetmap.org",
      },
    ],
  },
  // Future: add custom headers for IoT WebSocket CORS if needed
};

export default nextConfig;
