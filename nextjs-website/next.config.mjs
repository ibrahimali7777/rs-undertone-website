import { resolve } from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Puts the styles inside each page, so slow phones show the first text without waiting for a second file
  experimental: { inlineCss: true },
  // Pin the project root so Next.js does not pick up files from the parent folder.
  turbopack: { root: process.env.BASE_PATH ? resolve(import.meta.dirname, "..") : import.meta.dirname },
  // The old site had its home page on /home. That address keeps working.
  redirects: () => [{ source: "/home", destination: "/", permanent: true }],
};

// scripts/export-to-folder.mjs sets BASE_PATH to make plain files. Those cannot contain redirects.
if (process.env.BASE_PATH) {
  delete nextConfig.redirects;
  nextConfig.output = "export";
  nextConfig.basePath = process.env.BASE_PATH;
}

export default nextConfig;
