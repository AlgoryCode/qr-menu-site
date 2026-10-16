import { describe, expect, it } from "vitest";

import {
  applyKofteciGoogleReviewsUrl,
  isKofteciMenu,
  KOFTECI_GOOGLE_REVIEWS_URL,
} from "./kofteci-google-reviews";

describe("isKofteciMenu", () => {
  it("matches prod public id", () => {
    expect(isKofteciMenu({ publicId: "yNFfDXy1hJlCjHZKVh6SIw", businessName: "X" })).toBe(true);
  });

  it("matches business name on stage", () => {
    expect(
      isKofteciMenu({
        publicId: "stage-id",
        businessName: "Tarihi Ekmek İçi Sokak Köftecisi",
      }),
    ).toBe(true);
  });
});

describe("applyKofteciGoogleReviewsUrl", () => {
  it("sets the Google reviews link", () => {
    const menu = applyKofteciGoogleReviewsUrl({
      publicId: "yNFfDXy1hJlCjHZKVh6SIw",
      businessName: "Tarihi Ekmek İçi Sokak Köftecisi",
    } as Parameters<typeof applyKofteciGoogleReviewsUrl>[0]);
    expect(menu.googleReviewsUrl).toBe(KOFTECI_GOOGLE_REVIEWS_URL);
  });
});
