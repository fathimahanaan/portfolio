import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds plain files into the "out" folder, so any host (like Netlify) can serve them.
  output: "export",
  trailingSlash: true,
  // The pictures are already small .webp files, so they are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
