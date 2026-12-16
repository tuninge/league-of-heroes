import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // IPs da rede local a partir dos quais se pode abrir o servidor de desenvolvimento
  allowedDevOrigins: ["192.168.1.189", "192.168.1.182"],  
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
