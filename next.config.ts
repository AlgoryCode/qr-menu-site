import type { NextConfig } from "next";

const assetPrefix = process.env.MENU_ASSET_PREFIX?.trim() || "";

const nextConfig: NextConfig = {
  output: "standalone",
  assetPrefix: assetPrefix || undefined,
};

export default nextConfig;
