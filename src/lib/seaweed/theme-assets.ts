import {
  getThemeStaticAssetKeyByFile,
  listThemeStaticAssetFiles,
} from "@/themes/theme-static-assets";
import { getMenuThemeCatalogEntryByCode, type MenuThemeCode } from "@/themes/catalog";
import type { ThemeTier } from "@/themes/types";

import {
  DEFAULT_THEME_PACK_VERSION,
  getStoragePublicBaseUrl,
  getThemeMediaSource,
  isStorageThemeMediaEnabled,
} from "./config";
import { menuThemePackObjectKey } from "./object-keys";

function readMenuAssetPrefix(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_MENU_ASSET_PREFIX?.trim() ||
    process.env.MENU_ASSET_PREFIX?.trim() ||
    "";
  return fromEnv.replace(/\/$/, "");
}

function localThemePublicAssetUrl(tier: ThemeTier, themeCode: string, fileName: string): string {
  const normalized = fileName.replace(/^\/+/, "");
  const prefix = readMenuAssetPrefix();
  if (prefix) {
    return `${prefix}/themes/${themeCode}/${DEFAULT_THEME_PACK_VERSION}/${normalized}`;
  }
  return `/themes/${tier}/${themeCode}/${normalized}`;
}

export type MenuThemeAssetDescriptor = {
  themeCode: string;
  themeName: string;
  tier: ThemeTier;
  fileName: string;
  assetKey?: string;
  objectKey: string;
  url: string;
  source: "storage" | "local";
};

export function buildMenuThemeStorageUrl(
  themeCode: string,
  fileName: string,
  packVersion: string = DEFAULT_THEME_PACK_VERSION,
): string {
  const base = getStoragePublicBaseUrl();
  return `${base}/${menuThemePackObjectKey(themeCode, fileName, packVersion)}`;
}

/**
 * Statik tema görseli — her zaman repo `public/themes/{tier}/{code}/`.
 * CDN (Seaweed) yalnızca menü **ürün** görselleri (`menus/…`) için; tema paketi taşınmaz.
 */
export function resolveMenuThemeMediaUrl(input: {
  themeCode: string;
  fileName: string;
  tier?: ThemeTier;
  packVersion?: string;
}): string {
  const entry = getMenuThemeCatalogEntryByCode(input.themeCode);
  const tier = input.tier ?? entry?.tier ?? "free";
  return localThemePublicAssetUrl(tier, input.themeCode, input.fileName);
}

export function listRegisteredMenuThemeAssets(themeCode: string): MenuThemeAssetDescriptor[] {
  const entry = getMenuThemeCatalogEntryByCode(themeCode);
  if (!entry) return [];

  const files = listThemeStaticAssetFiles(themeCode as MenuThemeCode);
  return files.map((fileName) => {
    const assetKey = getThemeStaticAssetKeyByFile(themeCode as MenuThemeCode, fileName);
    const objectKey = menuThemePackObjectKey(themeCode, fileName);
    const url = resolveMenuThemeMediaUrl({ themeCode, fileName, tier: entry.tier });
    return {
      themeCode: entry.code,
      themeName: entry.name,
      tier: entry.tier,
      fileName,
      assetKey,
      objectKey,
      url,
      source: "local",
    };
  });
}

export { isStorageThemeMediaEnabled, getThemeMediaSource };
