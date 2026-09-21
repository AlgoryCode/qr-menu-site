export const THEME_PACK_VERSION = "v1";

export function themeAssetBaseUrl(): string {
  return (process.env.THEME_ASSET_BASE_URL ?? "").trim().replace(/\/$/, "");
}

export function themePackPath(themeId: string, fileName: string): string {
  const id = themeId.trim();
  const file = fileName.replace(/^\/+/, "");
  return `themes/${id}/${THEME_PACK_VERSION}/${file}`;
}

export function themeAssetUrl(themeId: string, fileName: string): string {
  const relative = `/${themePackPath(themeId, fileName)}`;
  const base = themeAssetBaseUrl();
  return base ? `${base}${relative}` : relative;
}

export function themeStylesheetUrl(themeId: string): string {
  return themeAssetUrl(themeId, "theme.css");
}
