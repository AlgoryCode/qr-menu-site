import { themeAssetUrl } from "@/lib/theme-pack";

export function publicMenuAsset(path: string): string {
  const prefix = process.env.MENU_ASSET_PREFIX?.trim() || "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!prefix) return normalized;
  if (normalized === prefix || normalized.startsWith(`${prefix}/`)) return normalized;
  return `${prefix}${normalized}`;
}

export function resolveMenuHeroImage(
  coverUrl: string | null | undefined,
  fallback: string,
): string {
  const fromMenu = coverUrl?.trim();
  if (fromMenu) return fromMenu;
  return fallback.trim();
}

export function resolveMenuLogoUrl(logoUrl: string | null | undefined): string | null {
  const fromMenu = logoUrl?.trim();
  return fromMenu || null;
}

export { themeAssetUrl };
