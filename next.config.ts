import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // plain files, so it can be hosted free on GitHub Pages
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Stops `next dev` from adding an AGENTS.md file.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
