import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // サーバを使わず、ファイルだけで配れる形（out フォルダ）に書き出す
  output: "export",
  experimental: {
    agentFeedback: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
