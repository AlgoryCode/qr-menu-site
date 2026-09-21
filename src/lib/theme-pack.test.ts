import { afterEach, describe, expect, it, vi } from "vitest";

import { themeAssetUrl, themePackPath, themeStylesheetUrl } from "./theme-pack";

describe("theme-pack", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("themePackPath_whenThemeAndFile_thenVersionedKey", () => {
    expect(themePackPath("luxury", "theme.css")).toBe("themes/luxury/v1/theme.css");
    expect(themePackPath("luxury", "/hero.svg")).toBe("themes/luxury/v1/hero.svg");
  });

  it("themeAssetUrl_whenBaseMissing_thenRootPath", () => {
    expect(themeStylesheetUrl("luxury")).toBe("/themes/luxury/v1/theme.css");
    expect(themeAssetUrl("maison-noir", "hero.jpg")).toBe("/themes/maison-noir/v1/hero.jpg");
  });

  it("themeAssetUrl_whenBaseSet_thenAbsoluteSeaweedUrl", () => {
    vi.stubEnv("THEME_ASSET_BASE_URL", "https://assets.qr.algorycode.com/buckets/qr-product-images/");
    expect(themeStylesheetUrl("luxury")).toBe(
      "https://assets.qr.algorycode.com/buckets/qr-product-images/themes/luxury/v1/theme.css",
    );
  });
});
