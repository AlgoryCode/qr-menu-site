import { afterEach, describe, expect, it, vi } from "vitest";

import { menuApiPath } from "./menu-api-path";

describe("menuApiPath", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("keeps the app path when no public prefix is set", () => {
    vi.stubEnv("MENU_API_PREFIX", "");
    expect(menuApiPath("/api/menu/chef/search")).toBe("/api/menu/chef/search");
  });

  it("prefixes the path the public gateway forwards to this app", () => {
    vi.stubEnv("MENU_API_PREFIX", "/menu");
    expect(menuApiPath("/api/menu/chef/search")).toBe("/menu/api/menu/chef/search");
  });
});
