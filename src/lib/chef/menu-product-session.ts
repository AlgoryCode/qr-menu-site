import {
  getPublicMenuProductsRequest,
  type MenuProductApiItem,
} from "@/lib/api";

import {
  readMenuProductSession,
  rememberMenuProductSession,
  MENU_PRODUCT_SESSION_LIMIT,
} from "./menu-product-session-store";

export { readMenuProductSession };

export const MENU_PRODUCT_SESSION_PAGE_SIZE = 50;

const MAX_PAGES = MENU_PRODUCT_SESSION_LIMIT / MENU_PRODUCT_SESSION_PAGE_SIZE;
const NAME_LIMIT = 200;
const TEXT_LIMIT = 120;
const DESCRIPTION_LIMIT = 500;
const IMAGE_URL_LIMIT = 2000;
const TAG_LIMIT = 80;
const TAG_COUNT_LIMIT = 20;

export type SessionMenuProduct = {
  productId: number;
  menuId: number;
  name: string;
  description: string | null;
  subCategoryId: number | null;
  subCategoryName: string | null;
  mainCategoryName: string | null;
  price: number | null;
  currency: string;
  imageUrl: string | null;
  available: boolean;
  tags: string[];
  allergens: string[];
};

type PageFetcher = (page: number, size: number) => Promise<MenuProductApiItem[]>;

const inflight = new Map<string, Promise<SessionMenuProduct[]>>();
const totals = new Map<string, number>();

function clip(value: string | null | undefined, max: number): string | null {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return null;
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

function imageUrlOf(value: string | null | undefined): string | null {
  const trimmed = value?.trim() ?? "";
  if (!trimmed || trimmed.length > IMAGE_URL_LIMIT) return null;
  return trimmed;
}

function asPrice(value: number | string | null | undefined): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value !== "string" || !value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function labels(items: Array<{ name: string }> | undefined): string[] {
  if (!items) return [];
  return items
    .map((item) => item.name.trim())
    .filter(Boolean)
    .slice(0, TAG_COUNT_LIMIT)
    .map((name) => name.slice(0, TAG_LIMIT));
}

export function toSessionProduct(product: MenuProductApiItem): SessionMenuProduct {
  return {
    productId: product.productId,
    menuId: product.menuId,
    name: clip(product.name, NAME_LIMIT) ?? "Ürün",
    description: clip(product.description, DESCRIPTION_LIMIT),
    subCategoryId: product.subCategoryId ?? null,
    subCategoryName: clip(product.subCategoryName, TEXT_LIMIT),
    mainCategoryName: clip(product.mainCategoryName, TEXT_LIMIT),
    price: asPrice(product.price),
    currency: clip(product.currency, 8) ?? "TRY",
    imageUrl: imageUrlOf(product.imageUrl),
    available: product.available !== false,
    tags: labels(product.tags),
    allergens: labels(product.allergens),
  };
}

function pageCountForMenu(totalElements: number): number {
  if (totalElements <= 0) return 0;
  return Math.min(MAX_PAGES, Math.ceil(totalElements / MENU_PRODUCT_SESSION_PAGE_SIZE));
}

function capProducts(products: SessionMenuProduct[]): SessionMenuProduct[] {
  const seen = new Set<number>();
  const unique: SessionMenuProduct[] = [];
  for (const product of products) {
    if (seen.has(product.productId)) continue;
    seen.add(product.productId);
    unique.push(product);
    if (unique.length >= MENU_PRODUCT_SESSION_LIMIT) break;
  }
  return unique;
}

export async function collectMenuProducts(
  totalElements: number,
  fetchPage: PageFetcher,
): Promise<SessionMenuProduct[]> {
  const pageCount = pageCountForMenu(totalElements);
  if (pageCount === 0) return [];
  const pages = await Promise.all(
    Array.from({ length: pageCount }, (_, page) =>
      fetchPage(page, MENU_PRODUCT_SESSION_PAGE_SIZE),
    ),
  );
  return capProducts(pages.flat().map(toSessionProduct));
}

async function defaultFetchPage(
  publicId: string,
  page: number,
  size: number,
): Promise<MenuProductApiItem[]> {
  const result = await getPublicMenuProductsRequest(publicId, page, size);
  return result.content;
}

function readyCatalog(publicId: string): SessionMenuProduct[] | null {
  const stored = readMenuProductSession(publicId);
  if (stored && stored.length > 0) return stored;
  return null;
}

export function ensureMenuProductSession(
  publicId: string,
  totalElements: number,
  fetchPage: PageFetcher = (page, size) => defaultFetchPage(publicId, page, size),
): Promise<SessionMenuProduct[]> {
  totals.set(publicId, totalElements);
  const stored = readyCatalog(publicId);
  if (stored) return Promise.resolve(stored);
  const pending = inflight.get(publicId);
  if (pending) return pending;
  const job = collectMenuProducts(totalElements, fetchPage)
    .then((products) =>
      products.length > 0 ? rememberMenuProductSession(publicId, products) : products,
    )
    .finally(() => {
      inflight.delete(publicId);
    });
  inflight.set(publicId, job);
  return job;
}

export function awaitMenuProductSession(publicId: string): Promise<SessionMenuProduct[]> {
  const stored = readyCatalog(publicId);
  if (stored) return Promise.resolve(stored);
  const pending = inflight.get(publicId);
  if (pending) return pending;
  const total = totals.get(publicId);
  if (total == null || total <= 0) return Promise.resolve([]);
  return ensureMenuProductSession(publicId, total);
}

export function chooseMenuCatalog(
  stored: SessionMenuProduct[],
  visible: MenuProductApiItem[],
): SessionMenuProduct[] {
  const fromScreen = capProducts(visible.map(toSessionProduct));
  if (stored.length >= fromScreen.length && stored.length > 0) return stored;
  if (fromScreen.length === 0) return stored;
  const seen = new Set(stored.map((product) => product.productId));
  const merged = [...stored];
  for (const product of fromScreen) {
    if (seen.has(product.productId)) continue;
    seen.add(product.productId);
    merged.push(product);
  }
  return merged.slice(0, MENU_PRODUCT_SESSION_LIMIT);
}
