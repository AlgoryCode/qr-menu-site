import type { MenuProfileApiItem } from "@/lib/api";

/** Tarihi Ekmek İçi Sokak Köftecisi — geçici; dashboard `googleReviewsUrl` gelene kadar. */
export const KOFTECI_GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?kgmid=/g/11ghfkstfp&hl=tr-TR&q=Tarihi+Ekmek+%C4%B0%C3%A7i+Sokak+K%C3%B6ftecisi&shem=epsd1,esd2e,ltae,rimspwouoe,sdpie&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=50320df3e43f2b7b&utm_source=epsd1,esd2e,ltae,rimspwouoe,sdpie,sh/x/loc/osrp/m5/1#lrd=0x14caa3df3b36a5cf:0x4642a3807ee4ce28,3,,,,";

const KOFTECI_PUBLIC_IDS = new Set(["yNFfDXy1hJlCjHZKVh6SIw"]);

function normalizeBusinessName(value: string | null | undefined): string {
  return (
    value
      ?.trim()
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .replace(/[^a-z0-9]/g, "") ?? ""
  );
}

export function isKofteciMenu(
  menu: Pick<MenuProfileApiItem, "publicId" | "businessName">,
): boolean {
  const publicId = menu.publicId?.trim() ?? "";
  if (KOFTECI_PUBLIC_IDS.has(publicId)) return true;
  const name = normalizeBusinessName(menu.businessName);
  return name.includes("ekmekicisokakkoftecisi") || name.includes("tarihiekmekici");
}

export function applyKofteciGoogleReviewsUrl(menu: MenuProfileApiItem): MenuProfileApiItem {
  if (!isKofteciMenu(menu)) return menu;
  return { ...menu, googleReviewsUrl: KOFTECI_GOOGLE_REVIEWS_URL };
}
