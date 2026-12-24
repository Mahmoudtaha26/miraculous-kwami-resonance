import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: {
    unoptimized: true,
  },
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/miraculous-kwami-resonance",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
