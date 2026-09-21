import type { NextConfig } from "next";

const assetPrefix = process.env.MENU_ASSET_PREFIX?.trim() || "";
const themeAssetBase = process.env.THEME_ASSET_BASE_URL?.trim() || "";

const nextConfig: NextConfig = {
  output: "standalone",
  assetPrefix: assetPrefix || undefined,
  env: {
    MENU_ASSET_PREFIX: assetPrefix,
    THEME_ASSET_BASE_URL: themeAssetBase,
  },
  async rewrites() {
    if (!assetPrefix) return [];
    return [{ source: `${assetPrefix}/:path*`, destination: "/:path*" }];
  },
};

export default nextConfig;
