import type { MenuProductApiItem } from "@/lib/api";
import { themePublicAssetUrl } from "@/themes/assets";

/** Geçici tema görseli — API `imageUrl` doluysa o kullanılır. */
const KOFTE_PORSIYON_IMAGE = themePublicAssetUrl(
  "free",
  "kahve-sokagi",
  "products/kofte-porsiyon.jpg",
);

const KOFTE_PORSIYON_PRODUCT_IDS = new Set([1164]);

function normalizeProductName(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ");
}

function isKoftePorsiyon(product: Pick<MenuProductApiItem, "productId" | "name">): boolean {
  if (KOFTE_PORSIYON_PRODUCT_IDS.has(product.productId)) return true;
  const name = normalizeProductName(product.name ?? "");
  return name === "kofte porsiyon";
}

export function resolveKahveProductImageUrl(
  product: Pick<MenuProductApiItem, "productId" | "name" | "imageUrl">,
): string | null {
  const fromApi = product.imageUrl?.trim();
  if (fromApi) return fromApi;
  if (isKoftePorsiyon(product)) return KOFTE_PORSIYON_IMAGE;
  return null;
}

export function withKahveProductImageOverrides<T extends MenuProductApiItem>(product: T): T {
  const imageUrl = resolveKahveProductImageUrl(product);
  if (!imageUrl || product.imageUrl?.trim()) return product;
  return { ...product, imageUrl };
}
