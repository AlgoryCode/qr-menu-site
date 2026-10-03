import { describe, expect, it } from "vitest";

import {
  buildPublicMenuCatalogPath,
  firstSearchParam,
  publicMenuActionHrefs,
  publicMenuNavKeyFromPath,
  publicMenuPath,
  publicMenuReviewsPath,
} from "./public-menu-paths";

describe("publicMenuPath", () => {
  it("uses the public ID as the menu URL", () => {
    expect(publicMenuPath("cafe-x")).toBe("/menu/cafe-x");
  });
});

describe("buildPublicMenuCatalogPath", () => {
  it("opens the catalog on the public ID URL", () => {
    expect(buildPublicMenuCatalogPath("cafe-x")).toBe("/menu/cafe-x");
  });

  it("keeps the table token on the public ID URL", () => {
    expect(buildPublicMenuCatalogPath("cafe-x", { tableToken: "abc" })).toBe(
      "/menu/cafe-x?t=abc",
    );
  });
});

describe("publicMenuNavKeyFromPath", () => {
  it("maps satellite and public ID paths", () => {
    expect(publicMenuNavKeyFromPath("/menu/cafe-x")).toBe("menu");
    expect(publicMenuNavKeyFromPath("/menu/cafe-x/yorumlar")).toBe(
      "reviews",
    );
  });
});

describe("publicMenuActionHrefs", () => {
  it("uses the public ID for menu and satellite routes for other panels", () => {
    expect(publicMenuActionHrefs("cafe-x")).toEqual({
      menu: "/menu/cafe-x",
      reviews: "/menu/cafe-x/yorumlar",
      reservation: "/menu/cafe-x/rezervasyon",
      feedback: "/menu/cafe-x/geri-bildirim",
      contact: "/menu/cafe-x/iletisim",
    });
    expect(publicMenuReviewsPath("cafe-x")).toBe("/menu/cafe-x/yorumlar");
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
