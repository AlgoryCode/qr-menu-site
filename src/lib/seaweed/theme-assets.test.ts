import { describe, expect, it, vi } from "vitest";

describe("resolveMenuThemeMediaUrl", () => {
  it("always serves theme static files from public/themes", async () => {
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
    ).toBe("/themes/free/kahve-sokagi/yerli-uretim.png");
  });

  it("uses legacy MENU_ASSET_PREFIX path when configured", async () => {
    vi.resetModules();
    vi.stubEnv("MENU_ASSET_PREFIX", "/menu/menu-assets");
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
        fileName: "logo.png",
      }),
    ).toBe("/menu/menu-assets/themes/kahve-sokagi/v1/logo.png");
    vi.unstubAllEnvs();
  });

  it("respects theme tier in local path", async () => {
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

describe("buildMenuThemeStorageUrl", () => {
  it("builds Seaweed object URL for uploads and product-image bucket layout", async () => {
    vi.resetModules();
    vi.doMock("@/lib/config", () => ({
      preferLocalThemeMediaFallback: () => false,
      PRODUCT_IMAGES_PUBLIC_BASE_URL: "https://cdn.example/qr-product-images",
      MENU_THEME_STORAGE_FOLDER: "themes",
      MENU_THEME_PACK_VERSION: "v1",
    }));
    vi.doMock("./config", () => ({
      getStoragePublicBaseUrl: () => "https://cdn.example/qr-product-images",
      DEFAULT_THEME_PACK_VERSION: "v1",
    }));

    const { buildMenuThemeStorageUrl } = await import("./theme-assets");
    expect(buildMenuThemeStorageUrl("kahve-sokagi", "yerli-uretim.png")).toBe(
      "https://cdn.example/qr-product-images/themes/kahve-sokagi/v1/yerli-uretim.png",
    );
  });
});
