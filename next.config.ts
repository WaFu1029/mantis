import type { NextConfig } from "next";

// GITHUB_PAGES=true builds a static copy served under wafu1029.github.io/mantis.
// Without it (Vercel, local dev) the site builds and runs as before, at the root.
const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/mantis" : "";

const nextConfig: NextConfig = pages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_BASE_PATH: basePath },
    }
  : {};

export default nextConfig;
