import { resolveMenuThemeMediaUrl } from "@/lib/seaweed/theme-assets";

import type { ThemeTier } from "./types";

/** URL prefix served from `public/themes/{tier}/{code}/` (synced from theme package `public/`). */
export function themePublicBaseUrl(tier: ThemeTier, code: string): string {
  return `/themes/${tier}/${code}`;
}

/** Tema statik görseli — Seaweed `menu-themes` bucket veya yerel `public/themes`. */
export function themePublicAssetUrl(tier: ThemeTier, code: string, relativePath: string): string {
  return resolveMenuThemeMediaUrl({ themeCode: code, fileName: relativePath, tier });
}

/** @deprecated Use `themePublicAssetUrl`; kept for redirects from legacy `/menu-templates/`. */
export const LEGACY_MENU_TEMPLATE_PUBLIC_PREFIX = "/menu-templates";
