import type { NextConfig } from "next";

const assetPrefix = process.env.MENU_ASSET_PREFIX?.trim() || "";
const themeAssetBase = process.env.THEME_ASSET_BASE_URL?.trim() || "";
const assetRewrite =
  process.env.MENU_ASSET_REWRITE?.trim() ||
  (assetPrefix.endsWith("/menu-assets") ? "/menu-assets" : assetPrefix);

const nextConfig: NextConfig = {
  output: "standalone",
  assetPrefix: assetPrefix || undefined,
  env: {
    MENU_ASSET_PREFIX: assetPrefix,
    THEME_ASSET_BASE_URL: themeAssetBase,
  },
  async rewrites() {
    if (!assetRewrite) return [];
    return [{ source: `${assetRewrite}/:path*`, destination: "/:path*" }];
  },
};

export default nextConfig;
