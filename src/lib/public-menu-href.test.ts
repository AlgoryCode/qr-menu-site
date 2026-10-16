import { afterEach, describe, expect, it, vi } from "vitest";

import { menuHref } from "@/lib/public-menu-href";

describe("menuHref", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses the fixed menu domain for dashboard menu URLs", () => {
    expect(
      menuHref({
        publicUrl: "https://stage.dashboard.algorycode.com/menu/abc123",
        publicId: "abc123",
      }),
    ).toBe("https://menu.algorycode.com/abc123/menu");
  });

  it("rewrites stage.qr publicUrl to the fixed menu origin", () => {
    expect(
      menuHref({
        publicUrl: "https://stage.qr.algorycode.com/menu/scxtG9KR5FrK0RlLjcYPUw",
        publicId: "scxtG9KR5FrK0RlLjcYPUw",
      }),
    ).toBe("https://menu.algorycode.com/scxtG9KR5FrK0RlLjcYPUw/menu");
  });

  it("rewrites legacy qr.algorycode.com publicUrl to the fixed menu origin", () => {
    expect(
      menuHref({
        publicUrl: "https://qr.algorycode.com/menu/pub-1",
        publicId: "pub-1",
      }),
    ).toBe("https://menu.algorycode.com/pub-1/menu");
  });

  it("rewrites localhost publicUrl to the fixed menu origin", () => {
    expect(
      menuHref({
        publicUrl: "http://localhost:3000/menu/pub-1",
        publicId: "pub-1",
      }),
    ).toBe("https://menu.algorycode.com/pub-1/menu");
  });

  it("strips a legacy content suffix", () => {
    expect(
      menuHref({
        publicUrl: "https://menu.algorycode.com/menu/pub-1/content?t=abc",
      }),
    ).toBe("https://menu.algorycode.com/pub-1/menu?t=abc");
  });

  it("ignores runtime menu origin overrides", () => {
    vi.stubEnv("NEXT_PUBLIC_MENU_APP_ORIGIN", "https://stage.dashboard.algorycode.com");
    expect(
      menuHref({
        publicUrl: "https://stage.qr.algorycode.com/menu/pub-1",
        publicId: "pub-1",
      }),
    ).toBe("https://menu.algorycode.com/pub-1/menu");
  });
});
