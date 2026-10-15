import {
  MENU_THEME_PACK_VERSION,
  preferLocalThemeMediaFallback,
  PRODUCT_IMAGES_PUBLIC_BASE_URL,
} from "@/lib/config";

export type ThemeMediaSource = "local" | "storage";

export { MENU_THEME_PACK_VERSION as DEFAULT_THEME_PACK_VERSION };

export function getStoragePublicBaseUrl(): string {
  return PRODUCT_IMAGES_PUBLIC_BASE_URL;
}

export function getThemeMediaSource(): ThemeMediaSource {
  return preferLocalThemeMediaFallback() ? "local" : "storage";
}

export function isStorageThemeMediaEnabled(): boolean {
  return getThemeMediaSource() === "storage";
}

/** @deprecated Use getStoragePublicBaseUrl */
export function getSeaweedFilerBaseUrl(): string {
  return getStoragePublicBaseUrl();
}

/** @deprecated Use getThemeMediaSource */
export function getSeaweedMediaSource(): ThemeMediaSource {
  return getThemeMediaSource();
}

/** @deprecated Use isStorageThemeMediaEnabled */
export function isSeaweedThemeMediaEnabled(): boolean {
  return isStorageThemeMediaEnabled();
}
