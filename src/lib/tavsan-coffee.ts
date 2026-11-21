import type { MenuProfileApiItem } from "@/lib/api";

export const TAVSAN_COFFEE_THEME_ID = "tavsan-coffee";

/** Prod Tavşan Coffe menüsü (menu 13). */
const TAVSAN_COFFEE_PUBLIC_IDS = new Set(["PmdSGVO7BP_mIMS_PY-ueg"]);

/**
 * Tavşan Coffe'ye özel tema. DB'de `modern-bistro` atanmış olsa da bu menü
 * kendi turuncu-beyaz temasıyla açılır; menü `tavsan-coffee` ile işaretlenirse de aynı.
 */
export function isTavsanCoffeeMenu(menu: Pick<MenuProfileApiItem, "publicId" | "themeId">): boolean {
  if (menu.themeId === TAVSAN_COFFEE_THEME_ID) return true;
  const publicId = menu.publicId?.trim() ?? "";
  return TAVSAN_COFFEE_PUBLIC_IDS.has(publicId);
}
