import { describe, expect, it } from "vitest";

import {
  googleMapsEmbedUrl,
  googleMapsSearchUrl,
  googlePlaceQuery,
} from "./google-reviews-url";

describe("googlePlaceQuery", () => {
  it("joins name and address", () => {
    expect(googlePlaceQuery("Limon", "Kadıköy")).toBe("Limon Kadıköy");
  });

  it("drops empty address", () => {
    expect(googlePlaceQuery("Limon", "  ")).toBe("Limon");
  });
});

describe("google maps urls", () => {
  it("encodes the place query", () => {
    const q = encodeURIComponent("Limon Kadıköy");
    expect(googleMapsSearchUrl("Limon", "Kadıköy")).toBe(
      `https://www.google.com/maps/search/?api=1&query=${q}`,
    );
    expect(googleMapsEmbedUrl("Limon", "Kadıköy")).toBe(
      `https://maps.google.com/maps?q=${q}&hl=tr&z=15&output=embed`,
    );
  });
});
