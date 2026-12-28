import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Saat `npm run dev`, pakai folder build terpisah supaya `npm run build`
  // tidak menimpa chunk dev yang sedang dipakai server lokal.
  distDir: process.env.npm_lifecycle_event === "dev" ? ".next-dev" : ".next",
  experimental: {
    // Formulir pengaduan boleh membawa sampai 3 foto (masing-masing maks 3 MB).
    serverActions: { bodySizeLimit: "12mb" },
  },
};

export default nextConfig;
