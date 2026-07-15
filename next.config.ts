import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 產出純靜態站（next build → out/），可部署到 Vercel / Netlify / GitHub Pages / Cloudflare Pages
  output: "export",
  // 靜態輸出時建議每個路由都輸出 index.html，方便任何靜態主機
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
