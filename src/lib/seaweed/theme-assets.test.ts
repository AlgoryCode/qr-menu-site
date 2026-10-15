import { describe, expect, it, vi } from "vitest";

describe("resolveMenuThemeMediaUrl", () => {
  it("builds URL under product-images bucket themes folder", async () => {
    vi.resetModules();
    vi.doMock("@/lib/config", () => ({
      preferLocalThemeMediaFallback: () => false,
      PRODUCT_IMAGES_PUBLIC_BASE_URL: "https://cdn.example/qr-product-images",
      MENU_THEME_STORAGE_FOLDER: "themes",
      MENU_THEME_PACK_VERSION: "v1",
    }));

    const { resolveMenuThemeMediaUrl } = await import("./theme-assets");
    expect(
      resolveMenuThemeMediaUrl({
        themeCode: "kahve-sokagi",
        fileName: "yerli-uretim.png",
      }),
    ).toBe("https://cdn.example/qr-product-images/themes/kahve-sokagi/v1/yerli-uretim.png");
  });

  it("uses local public path only in local dev fallback mode", async () => {
    vi.resetModules();
    vi.doMock("@/lib/config", () => ({
      preferLocalThemeMediaFallback: () => true,
      PRODUCT_IMAGES_PUBLIC_BASE_URL: "http://localhost:8888/buckets/qr-product-images",
      MENU_THEME_STORAGE_FOLDER: "themes",
      MENU_THEME_PACK_VERSION: "v1",
    }));

    const { resolveMenuThemeMediaUrl } = await import("./theme-assets");
    expect(
      resolveMenuThemeMediaUrl({
        themeCode: "kahve-sokagi",
        fileName: "yerli-uretim.png",
        tier: "free",
      }),
    ).toBe("/themes/free/kahve-sokagi/yerli-uretim.png");
  });
});
