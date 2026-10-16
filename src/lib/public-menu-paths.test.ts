import { describe, expect, it } from "vitest";

import {
  buildPublicMenuCatalogPath,
  firstSearchParam,
  normalizeLegacyPublicMenuPath,
  publicMenuActionHrefs,
  publicMenuNavKeyFromPath,
  publicMenuPath,
  publicMenuReviewsPath,
} from "./public-menu-paths";

describe("publicMenuPath", () => {
  it("puts public ID before /menu", () => {
    expect(publicMenuPath("cafe-x")).toBe("/cafe-x/menu");
  });
});

describe("normalizeLegacyPublicMenuPath", () => {
  it("rewrites legacy menu URLs", () => {
    expect(normalizeLegacyPublicMenuPath("/menu/cafe-x")).toBe("/cafe-x/menu");
    expect(normalizeLegacyPublicMenuPath("/menu/cafe-x/yorumlar")).toBe(
      "/cafe-x/menu/yorumlar",
    );
    expect(normalizeLegacyPublicMenuPath("/menu/cafe-x/content")).toBe("/cafe-x/menu");
  });

  it("leaves canonical paths unchanged", () => {
    expect(normalizeLegacyPublicMenuPath("/cafe-x/menu")).toBe("/cafe-x/menu");
  });
});

describe("buildPublicMenuCatalogPath", () => {
  it("opens the catalog on the public ID URL", () => {
    expect(buildPublicMenuCatalogPath("cafe-x")).toBe("/cafe-x/menu");
  });

  it("keeps the table token on the public ID URL", () => {
    expect(buildPublicMenuCatalogPath("cafe-x", { tableToken: "abc" })).toBe(
      "/cafe-x/menu?t=abc",
    );
  });
});

describe("publicMenuNavKeyFromPath", () => {
  it("maps satellite and public ID paths", () => {
    expect(publicMenuNavKeyFromPath("/cafe-x/menu")).toBe("menu");
    expect(publicMenuNavKeyFromPath("/cafe-x/menu/yorumlar")).toBe("reviews");
    expect(publicMenuNavKeyFromPath("/menu/cafe-x/yorumlar")).toBe("reviews");
  });
});

describe("publicMenuActionHrefs", () => {
  it("uses the public ID for menu and satellite routes for other panels", () => {
    expect(publicMenuActionHrefs("cafe-x")).toEqual({
      menu: "/cafe-x/menu",
      reviews: "/cafe-x/menu/yorumlar",
      reservation: "/cafe-x/menu/rezervasyon",
      feedback: "/cafe-x/menu/geri-bildirim",
      contact: "/cafe-x/menu/iletisim",
    });
    expect(publicMenuReviewsPath("cafe-x")).toBe("/cafe-x/menu/yorumlar");
  });
});

describe("firstSearchParam", () => {
  it("reads the first trimmed value", () => {
    expect(firstSearchParam(" abc ")).toBe("abc");
    expect(firstSearchParam([" x ", "y"])).toBe("x");
    expect(firstSearchParam(undefined)).toBeUndefined();
    expect(firstSearchParam("")).toBeUndefined();
  });
});
