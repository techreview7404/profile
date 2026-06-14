// next.config.js
/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repo = process.env.NEXT_PUBLIC_REPO || "";
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const basePath =
  configuredBasePath || (isGitHubPages && repo ? `/${repo}` : "");

module.exports = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

/* CHECKPOINT: phase-9 DONE */
