import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Serve the pre-compressed WebP files in /public as they are, so Vercel's
    // Image Optimization quota is never used. Responsive srcsets are built in components/Img.tsx.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/:dir(img|tiles)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
