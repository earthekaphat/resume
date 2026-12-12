import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Pin the project root so a stray lockfile in a parent folder isn't picked up.
  turbopack: {
    root: path.join(__dirname),
  },
  // The gift-swap day finder moved to a shorter link.
  async redirects() {
    return [
      { source: "/hangout", destination: "/xmas", permanent: false },
      // The Beijing plan started as a static page; it now lives at /trips/beijing.
      { source: "/beijing.html", destination: "/trips/beijing", permanent: true },
    ];
  },
};

export default nextConfig;
