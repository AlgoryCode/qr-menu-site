import { describe, expect, it } from "vitest";

import {
  buildPublicMenuCatalogPath,
  buildPublicMenuContentPath,
  firstSearchParam,
  isPublicMenuCatalogSurface,
  publicMenuActionHrefs,
  publicMenuNavKeyFromPath,
  publicMenuPath,
  publicMenuReviewsPath,
} from "./public-menu-paths";

function params(entries: Record<string, string> = {}) {
  const map = new URLSearchParams(entries);
  return { get: (name: string) => map.get(name) };
}

describe("publicMenuPath", () => {
  it("points at the hub, not a nested menu route", () => {
    expect(publicMenuPath("cafe-x")).toBe("/menu/cafe-x");
  });
});

describe("buildPublicMenuCatalogPath", () => {
  it("keeps catalog on the hub URL with view=menu", () => {
    expect(buildPublicMenuCatalogPath("cafe-x")).toBe("/menu/cafe-x?view=menu");
  });

  it("uses the table content URL when a table token is present", () => {
    expect(buildPublicMenuCatalogPath("cafe-x", { tableToken: "abc" })).toBe(
      "/menu/cafe-x/content?t=abc",
    );
  });
});

describe("buildPublicMenuContentPath", () => {
  it("keeps table QR URLs on /content", () => {
    expect(buildPublicMenuContentPath("cafe-x", { tableToken: "abc" })).toBe(
      "/menu/cafe-x/content?t=abc",
    );
  });
});

describe("isPublicMenuCatalogSurface", () => {
  it("treats /content as catalog", () => {
    expect(isPublicMenuCatalogSurface("/menu/cafe-x/content", params())).toBe(true);
  });

  it("treats view=menu on the hub as catalog", () => {
    expect(
      isPublicMenuCatalogSurface("/menu/cafe-x", params({ view: "menu" })),
    ).toBe(true);
  });

  it("treats the bare hub as landing", () => {
    expect(isPublicMenuCatalogSurface("/menu/cafe-x", params())).toBe(false);
  });
});

describe("publicMenuNavKeyFromPath", () => {
  it("maps satellite and hub paths", () => {
    expect(publicMenuNavKeyFromPath("/menu/cafe-x", params())).toBe("landing");
    expect(publicMenuNavKeyFromPath("/menu/cafe-x/yorumlar", params())).toBe(
      "reviews",
    );
    expect(
      publicMenuNavKeyFromPath("/menu/cafe-x", params({ view: "menu" })),
    ).toBe("menu");
  });
});

describe("publicMenuActionHrefs", () => {
  it("sends menu to the hub query and reviews to a satellite route", () => {
    expect(publicMenuActionHrefs("cafe-x")).toEqual({
      menu: "/menu/cafe-x?view=menu",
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
