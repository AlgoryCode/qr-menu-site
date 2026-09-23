import type { SessionMenuProduct } from "./menu-product-session";

export const MENU_PRODUCT_SESSION_LIMIT = 400;

const memory = new Map<string, SessionMenuProduct[]>();

function storageKey(publicId: string): string {
  return `algory_menu_products:${publicId}`;
}

function readRaw(publicId: string): string | null {
  if (typeof sessionStorage === "undefined") return null;
  return sessionStorage.getItem(storageKey(publicId));
}

function parseStored(raw: string): SessionMenuProduct[] | null {
  try {
    const parsed = JSON.parse(raw) as { products?: SessionMenuProduct[] } | SessionMenuProduct[];
    if (Array.isArray(parsed)) return parsed;
    if (!parsed || !Array.isArray(parsed.products)) return null;
    return parsed.products;
  } catch {
    return null;
  }
}

function longerCatalog(
  left: SessionMenuProduct[] | null,
  right: SessionMenuProduct[] | null,
): SessionMenuProduct[] | null {
  if (!left) return right;
  if (!right) return left;
  return right.length > left.length ? right : left;
}

export function readMenuProductSession(publicId: string): SessionMenuProduct[] | null {
  const fromMemory = memory.has(publicId) ? (memory.get(publicId) ?? []) : null;
  const raw = readRaw(publicId);
  const fromStorage = raw == null ? null : parseStored(raw);
  const products = longerCatalog(fromMemory, fromStorage);
  if (!products) return null;
  memory.set(publicId, products);
  return products;
}

export function rememberMenuProductSession(
  publicId: string,
  products: SessionMenuProduct[],
): SessionMenuProduct[] {
  const capped = products.slice(0, MENU_PRODUCT_SESSION_LIMIT);
  memory.set(publicId, capped);
  if (typeof sessionStorage === "undefined") return capped;
  try {
    sessionStorage.setItem(storageKey(publicId), JSON.stringify({ products: capped }));
  } catch (error) {
    console.error("menu product session write failed", error);
  }
  return capped;
}
