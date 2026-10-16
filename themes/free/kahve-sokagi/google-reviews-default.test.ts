import { describe, expect, it } from "vitest";

import {
  enrichKahveSokagiMenuProfile,
  KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL,
  resolveKahveSokagiGoogleReviewsUrl,
} from "./google-reviews-default";

describe("resolveKahveSokagiGoogleReviewsUrl", () => {
  it("uses API value when set", () => {
    expect(resolveKahveSokagiGoogleReviewsUrl("https://example.com/review")).toBe(
      "https://example.com/review",
    );
  });

  it("falls back to theme default", () => {
    expect(resolveKahveSokagiGoogleReviewsUrl(null)).toBe(
      KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL,
    );
  });
});

describe("enrichKahveSokagiMenuProfile", () => {
  it("sets googleReviewsUrl on menu", () => {
    const menu = enrichKahveSokagiMenuProfile({
      businessName: "Test",
    } as Parameters<typeof enrichKahveSokagiMenuProfile>[0]);
    expect(menu.googleReviewsUrl).toBe(KAHVE_SOKAGI_DEFAULT_GOOGLE_REVIEWS_URL);
  });
});
