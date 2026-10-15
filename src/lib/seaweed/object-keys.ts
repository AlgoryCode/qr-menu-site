import { DEFAULT_THEME_PACK_VERSION } from "./config";
import { MENU_THEME_STORAGE_FOLDER } from "@/lib/config";

/**
 * Object keys inside bucket {@link PRODUCT_IMAGES_BUCKET} (`qr-product-images`).
 * — Ürün: `menus/{menuId}/…` (API `imageUrl`)
 * — Tema: `{@link MENU_THEME_STORAGE_FOLDER}/{themeCode}/v1/…`
 */

export function menuProductObjectKey(menuId: number, objectKey: string): string {
  const normalized = objectKey.replace(/^\/+/, "");
  if (normalized.startsWith(`menus/${menuId}/`)) return normalized;
  return `menus/${menuId}/products/${normalized}`;
}

export function menuThemePackObjectKey(
  themeCode: string,
  fileName: string,
  packVersion: string = DEFAULT_THEME_PACK_VERSION,
): string {
  const code = themeCode.trim().replace(/^\/+|\/+$/g, "");
  const file = fileName.trim().replace(/^\/+/, "");
  return `${MENU_THEME_STORAGE_FOLDER}/${code}/${packVersion}/${file}`;
}
