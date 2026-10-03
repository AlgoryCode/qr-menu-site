import { describe, expect, it } from "vitest";

import { buildSearchParamsForView } from "./use-public-menu-url-state";

describe("buildSearchParamsForView", () => {
  it("does not add an obsolete catalog marker", () => {
    const current = new URLSearchParams("view=menu");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("");
  });

  it("keeps the table token while clearing the category", () => {
    const current = new URLSearchParams("t=abc&view=menu&categoryId=4");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("t=abc");
  });

  it("writes a category without a catalog marker", () => {
    const current = new URLSearchParams("view=menu");
    const next = buildSearchParamsForView(
      { type: "category", categoryId: 4 },
      current,
      false,
    );
    expect(next.toString()).toBe("categoryId=4");
  });

  it("does not keep an unrelated view value", () => {
    const current = new URLSearchParams("view=other");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("");
  });
});
