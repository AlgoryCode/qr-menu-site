import { describe, expect, it } from "vitest";

import { buildSearchParamsForView } from "./use-public-menu-url-state";

describe("buildSearchParamsForView", () => {
  it("keeps view=menu when the catalog home has no category", () => {
    const current = new URLSearchParams("view=menu");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("view=menu");
  });

  it("keeps the table token and catalog view together", () => {
    const current = new URLSearchParams("t=abc&view=menu&categoryId=4");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("t=abc&view=menu");
  });

  it("keeps view=menu while writing a category", () => {
    const current = new URLSearchParams("view=menu");
    const next = buildSearchParamsForView(
      { type: "category", categoryId: 4 },
      current,
      false,
    );
    expect(next.toString()).toBe("view=menu&categoryId=4");
  });

  it("does not keep an unrelated view value", () => {
    const current = new URLSearchParams("view=other");
    const next = buildSearchParamsForView({ type: "home" }, current, false);
    expect(next.toString()).toBe("");
  });
});
