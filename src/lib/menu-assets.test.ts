import { afterEach, describe, expect, it, vi } from "vitest";

import { publicMenuAsset, resolveMenuHeroImage, resolveMenuLogoUrl } from "./menu-assets";

describe("menu-assets", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("prefers menu cover over theme fallback", () => {
    expect(resolveMenuHeroImage(" https://cdn/cover.png ", "/theme/hero.png")).toBe(
      "https://cdn/cover.png",
    );
  });

  it("uses theme fallback when cover is missing", () => {
    expect(resolveMenuHeroImage(null, "/theme/hero.png")).toBe("/theme/hero.png");
    expect(resolveMenuHeroImage("  ", "/theme/hero.png")).toBe("/theme/hero.png");
  });

  it("returns null logo when menu has none", () => {
    expect(resolveMenuLogoUrl(null)).toBeNull();
    expect(resolveMenuLogoUrl("  ")).toBeNull();
    expect(resolveMenuLogoUrl("https://cdn/logo.png")).toBe("https://cdn/logo.png");
  });

  it("publicMenuAsset_whenPrefixMissing_thenKeepsRootPath", () => {
    expect(publicMenuAsset("/menu-templates/elixir/hero.svg")).toBe(
      "/menu-templates/elixir/hero.svg",
    );
  });

  it("publicMenuAsset_whenPrefixSet_thenPrefixesOnce", () => {
    vi.stubEnv("MENU_ASSET_PREFIX", "/menu-assets");
    expect(publicMenuAsset("/menu-templates/elixir/hero.svg")).toBe(
      "/menu-assets/menu-templates/elixir/hero.svg",
    );
    expect(publicMenuAsset("/menu-assets/menu-templates/elixir/hero.svg")).toBe(
      "/menu-assets/menu-templates/elixir/hero.svg",
    );
  });
});
