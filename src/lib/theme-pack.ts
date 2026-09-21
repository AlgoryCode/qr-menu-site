export const THEME_PACK_VERSION = "v1";

function assetPrefix(): string {
  return (process.env.MENU_ASSET_PREFIX ?? "").trim().replace(/\/$/, "");
}

export function themePackPath(themeId: string, fileName: string): string {
  const id = themeId.trim();
  const file = fileName.replace(/^\/+/, "");
  return `themes/${id}/${THEME_PACK_VERSION}/${file}`;
}

export function themeAssetUrl(themeId: string, fileName: string): string {
  const path = `/${themePackPath(themeId, fileName)}`;
  const prefix = assetPrefix();
  if (!prefix || path.startsWith(`${prefix}/`)) return path;
  return `${prefix}${path}`;
}
