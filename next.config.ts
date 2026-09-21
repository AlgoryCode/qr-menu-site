import type { NextConfig } from "next";

const assetPrefix = process.env.MENU_ASSET_PREFIX?.trim() || "";
const assetRewrite =
  process.env.MENU_ASSET_REWRITE?.trim() ||
  (assetPrefix.endsWith("/menu-assets") ? "/menu-assets" : assetPrefix);

const nextConfig: NextConfig = {
  output: "standalone",
  assetPrefix: assetPrefix || undefined,
  env: {
    MENU_ASSET_PREFIX: assetPrefix,
  },
  async rewrites() {
    if (!assetRewrite) return [];
    return [{ source: `${assetRewrite}/:path*`, destination: "/:path*" }];
  },
};

export default nextConfig;
