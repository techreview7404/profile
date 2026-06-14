// next.config.js
/** @type {import('next').NextConfig} */
const isGH = process.env.GITHUB_PAGES === 'true';
const repo = process.env.NEXT_PUBLIC_REPO || '';

module.exports = {
  output: 'export',
  basePath: isGH ? `/${repo}` : '',
  images: { unoptimized: true },
  trailingSlash: true,
};
