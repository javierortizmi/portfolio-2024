import type { NextConfig } from "next";

// Archived showcase: emit plain static files so nothing runs server-side
// (no Server Actions, middleware or image optimizer to keep patched).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
