import { describe, expect, it } from "vitest";

import { legacyCategoryQueryPath } from "@/lib/public-menu-paths";

import {
  buildSearchParamsForView,
  parsePublicMenuViewFromSearchParams,
} from "./use-public-menu-url-state";

describe("public menu category query", () => {
  it("writes real main and sub ids", () => {
    const params = buildSearchParamsForView(
      {
        type: "category",
        categoryId: 8,
        mainCategoryId: 8,
        subCategoryId: 21,
      },
      new URLSearchParams("t=masa-1"),
      true,
    );

    expect(params.get("main")).toBe("8");
    expect(params.get("sub")).toBe("21");
    expect(params.get("t")).toBe("masa-1");
    expect(params.get("categoryId")).toBeNull();
    expect(params.get("subCategoryId")).toBeNull();
  });

  it("reads main and sub back into real category ids", () => {
    const view = parsePublicMenuViewFromSearchParams(
      new URLSearchParams("main=8&sub=21"),
      true,
    );

    expect(view).toEqual({
      type: "category",
      categoryId: 8,
      mainCategoryId: 8,
      subCategoryId: 21,
    });
  });

  it("writes a subcategory selection as sub", () => {
    const params = buildSearchParamsForView(
      { type: "category", categoryId: 21 },
      new URLSearchParams(),
      false,
    );

    expect(params.toString()).toBe("sub=21");
    expect(
      parsePublicMenuViewFromSearchParams(params, false),
    ).toEqual({
      type: "category",
      categoryId: 21,
      mainCategoryId: null,
      subCategoryId: 21,
    });
  });

  it("reads a legacy prefixed category id as the real main id", () => {
    const view = parsePublicMenuViewFromSearchParams(
      new URLSearchParams("categoryId=1000004&subCategoryId=9"),
      true,
    );

    expect(view).toEqual({
      type: "category",
      categoryId: 4,
      mainCategoryId: 4,
      subCategoryId: 9,
    });
  });

  it("rewrites a prefixed category query to the real main id", () => {
    expect(
      legacyCategoryQueryPath("scxtG9KR5FrK0RlLjcYPUw", {
        categoryId: "1000094",
        t: "masa-1",
      }),
    ).toBe("/menu/scxtG9KR5FrK0RlLjcYPUw?t=masa-1&main=94");
  });
});
