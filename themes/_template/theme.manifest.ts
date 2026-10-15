import type { MenuThemeRecord } from "../types";

/**
 * Copy this folder to `themes/free/{code}` or `themes/premium/{code}`.
 * Register the theme in `themes/catalog.ts` and wire the Component in `themes/registry.ts`.
 *
 * `id` must match the primary key in the backend `menu_theme` table.
 */
export const themeManifest = {
  id: 0,
  code: "my-theme",
  name: "My Theme",
  description: null,
  tier: "free",
  sortOrder: 100,
  active: true,
} as const satisfies MenuThemeRecord;
