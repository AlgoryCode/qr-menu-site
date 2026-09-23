import { afterEach, describe, expect, it, vi } from "vitest";

import type { MenuProductApiItem } from "@/lib/api";

import {
  collectMenuProducts,
  ensureMenuProductSession,
  MENU_PRODUCT_SESSION_PAGE_SIZE,
  readMenuProductSession,
} from "./menu-product-session";

function apiProduct(overrides: Partial<MenuProductApiItem> = {}): MenuProductApiItem {
  return {
    productId: 11,
    menuId: 7,
    name: "Karnıyarık",
    description: "Fırın patlıcan",
    price: "240",
    currency: "TRY",
    subCategoryId: 3,
    subCategoryName: "Et Yemekleri",
    mainCategoryName: "Ana Yemekler",
    tags: [{ id: 1, slug: "etli", name: "etli", sortOrder: 0 }],
    allergens: [{ id: 2, slug: "gluten", name: "gluten", sortOrder: 0 }],
    sortOrder: 0,
    imageUrl: "https://cdn.example/k.jpg",
    available: true,
    ...overrides,
  };
}

describe("collectMenuProducts", () => {
  it("merges pages and keeps card fields", async () => {
    const fetchPage = vi.fn(async (page: number) => {
      if (page === 0) return [apiProduct()];
      return [apiProduct({ productId: 12, name: "Ayran", imageUrl: "https://cdn.example/a.jpg" })];
    });

    const products = await collectMenuProducts(MENU_PRODUCT_SESSION_PAGE_SIZE + 1, fetchPage);

    expect(fetchPage).toHaveBeenCalledTimes(2);
    expect(products.map((product) => product.productId)).toEqual([11, 12]);
    expect(products[0]).toMatchObject({
      name: "Karnıyarık",
      description: "Fırın patlıcan",
      price: 240,
      imageUrl: "https://cdn.example/k.jpg",
      mainCategoryName: "Ana Yemekler",
      tags: ["etli"],
      allergens: ["gluten"],
    });
  });
});

describe("ensureMenuProductSession", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("writes card fields into sessionStorage and shares one fetch", async () => {
    const storage = new Map<string, string>();
    vi.stubGlobal("sessionStorage", {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    });
    const publicId = `session-${Date.now()}`;
    let resolvePage: (products: MenuProductApiItem[]) => void = () => undefined;
    const pending = new Promise<MenuProductApiItem[]>((resolve) => {
      resolvePage = resolve;
    });
    const fetchPage = vi.fn(() => pending);

    const first = ensureMenuProductSession(publicId, 1, fetchPage);
    const second = ensureMenuProductSession(publicId, 1, fetchPage);
    resolvePage([apiProduct()]);
    const [stored] = await Promise.all([first, second]);

    expect(fetchPage).toHaveBeenCalledTimes(1);
    expect(stored[0]?.imageUrl).toBe("https://cdn.example/k.jpg");
    expect(storage.get(`algory_menu_products:${publicId}`)).toContain("https://cdn.example/k.jpg");
    expect(readMenuProductSession(publicId)?.[0]?.description).toBe("Fırın patlıcan");
  });
});
