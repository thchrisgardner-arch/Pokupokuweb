import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Igual que la app: Tailwind 4 se procesa con su loader de Turbopack
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
