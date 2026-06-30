import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mmimlaxiujbkvxosrirt.supabase.co",
      },
    ],
  },
  reactCompiler: true
};

export default nextConfig;