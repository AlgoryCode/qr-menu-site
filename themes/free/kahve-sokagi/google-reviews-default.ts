import type { MenuProfileApiItem } from "@/lib/api";

/**
 * Geçici köfteci varsayılanı — qr-api `googleReviewsUrl` yayınlanana kadar.
 * API dolu gelirse o değer önceliklidir.
 */
export const KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?kgmid=/g/11ghfkstfp&hl=tr-TR&q=Tarihi+Ekmek+%C4%B0%C3%A7i+Sokak+K%C3%B6ftecisi&shem=epsd1,esd2e,ltae,rimspwouoe,sdpie&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=50320df3e43f2b7b&utm_source=epsd1,esd2e,ltae,rimspwouoe,sdpie,sh/x/loc/osrp/m5/1#lrd=0x14caa3df3b36a5cf:0x4642a3807ee4ce28,3,,,,";

export function resolveKahveSokagiGoogleReviewsUrl(
  fromMenu?: string | null,
): string {
  const fromApi = fromMenu?.trim();
  return fromApi || KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL;
}

export function enrichKahveSokagiMenuProfile(menu: MenuProfileApiItem): MenuProfileApiItem {
  return {
    ...menu,
    googleReviewsUrl: resolveKahveSokagiGoogleReviewsUrl(menu.googleReviewsUrl),
  };
}
