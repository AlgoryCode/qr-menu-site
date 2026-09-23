import type { NextConfig } from "next";

const assetPrefix = process.env.MENU_ASSET_PREFIX?.trim() || "";
const assetRewrite =
  process.env.MENU_ASSET_REWRITE?.trim() ||
  (assetPrefix.endsWith("/menu-assets") ? "/menu-assets" : assetPrefix);

const menuApiPrefix = process.env.MENU_PUBLIC_PATH_STRIP === "1" ? "/menu" : "";

const nextConfig: NextConfig = {
  output: "standalone",
  assetPrefix: assetPrefix || undefined,
  env: {
    MENU_ASSET_PREFIX: assetPrefix,
    MENU_API_PREFIX: menuApiPrefix,
  },
  async rewrites() {
    if (!assetRewrite) return [];
    return [{ source: `${assetRewrite}/:path*`, destination: "/:path*" }];
  },
};

export default nextConfig;
