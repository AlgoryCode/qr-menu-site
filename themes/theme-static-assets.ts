import type { MenuThemeCode } from "./catalog";

/**
 * Tema paketlerindeki statik dosyalar — Seaweed `qr-product-images/themes/{code}/v1/` ile aynı isimler.
 * Ürün fotoğrafları burada değil; menü public API `imageUrl` ile gelir.
 */
export const THEME_STATIC_ASSETS: Partial<
  Record<MenuThemeCode, { files: readonly string[]; keys?: Record<string, string> }>
> = {
  luxury: {
    files: ["contact-bg.png", "feedback-bg.png", "reservation-bg.png"],
    keys: {
      contact: "contact-bg.png",
      feedback: "feedback-bg.png",
      reservation: "reservation-bg.png",
      hero: "reservation-bg.png",
    },
  },
  "petite-patisserie": { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  "folio-rouge": { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  "lucite-gris": { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  rubric: { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  bigarade: { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  elixir: { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  "modern-bistro": {
    files: ["brand-avatar.png", "hero-banner.png", "hero.svg"],
    keys: { hero: "hero-banner.png", avatar: "brand-avatar.png" },
  },
  "tavsan-coffee": {
    files: ["tavsan-bg.webp", "tavsan-mascot.svg"],
    keys: { hero: "tavsan-bg.webp", mascot: "tavsan-mascot.svg" },
  },
  "clever-dish-scribe": { files: ["hero.svg"], keys: { hero: "hero.svg" } },
  "maison-noir": { files: ["hero.jpg"], keys: { hero: "hero.jpg" } },
  "kahve-sokagi": {
    files: ["hero-brand.jpg", "hero-storefront.png", "hero.png", "logo.jpg", "logo.png", "yerli-uretim.png"],
    keys: {
      hero: "hero-brand.jpg",
      logo: "logo.jpg",
      "yerli-uretim": "yerli-uretim.png",
    },
  },
};

export function listThemeStaticAssetFiles(themeCode: MenuThemeCode): string[] {
  const entry = THEME_STATIC_ASSETS[themeCode];
  return entry ? [...entry.files] : [];
}

export function getThemeStaticAssetKeyByFile(themeCode: MenuThemeCode, fileName: string): string | undefined {
  const entry = THEME_STATIC_ASSETS[themeCode];
  if (!entry?.keys) return undefined;
  for (const [key, file] of Object.entries(entry.keys)) {
    if (file === fileName) return key;
  }
  return undefined;
}

export function resolveThemeStaticAssetByKey(themeCode: MenuThemeCode, assetKey: string): string | null {
  const file = THEME_STATIC_ASSETS[themeCode]?.keys?.[assetKey];
  return file ?? null;
}
