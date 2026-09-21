import { afterEach, describe, expect, it, vi } from "vitest";

import { themeAssetUrl, themePackPath } from "./theme-pack";

describe("theme-pack", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("themePackPath_whenThemeAndFile_thenVersionedKey", () => {
    expect(themePackPath("luxury", "theme.css")).toBe("themes/luxury/v1/theme.css");
    expect(themePackPath("luxury", "/hero.svg")).toBe("themes/luxury/v1/hero.svg");
  });

  it("themeAssetUrl_whenPrefixMissing_thenRootPath", () => {
    expect(themeAssetUrl("maison-noir", "hero.jpg")).toBe("/themes/maison-noir/v1/hero.jpg");
  });

  it("themeAssetUrl_whenPrefixSet_thenPrefixesOnce", () => {
    vi.stubEnv("MENU_ASSET_PREFIX", "/menu/menu-assets");
    expect(themeAssetUrl("luxury", "reservation-bg.png")).toBe(
      "/menu/menu-assets/themes/luxury/v1/reservation-bg.png",
    );
  });
});
