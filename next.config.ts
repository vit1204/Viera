import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
   allowedDevOrigins: [
    "http://localhost:3000",
    "https://viera-55kx.vercel.app"
   ]
  
};

export default nextConfig;
