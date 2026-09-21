import { describe, expect, it } from "vitest";

import { themeStylesFor } from "./theme-styles";

describe("theme-styles", () => {
  it("themeStylesFor_whenKnownId_thenReturnsThatTheme", () => {
    expect(themeStylesFor("maison-noir")).toContain(".maison-noir-menu");
    expect(themeStylesFor("kahve-sokagi")).toContain(".kahve-sokagi-menu");
  });

  it("themeStylesFor_whenUnknownId_thenReturnsLuxury", () => {
    expect(themeStylesFor("missing")).toContain(".luxury-menu");
  });
});
