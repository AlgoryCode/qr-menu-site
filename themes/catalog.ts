import type { MenuThemeRecord } from "./types";

/**
 * Canonical theme registry aligned with backend `menu_theme` rows.
 * `id` and `code` must stay in sync with `/menu/themes` and menu.themeId.
 */
export const MENU_THEME_CATALOG = [
  {
    id: 1,
    code: "luxury",
    name: "Luxury",
    description: null,
    tier: "free",
    sortOrder: 10,
    active: true,
  },
  {
    id: 2,
    code: "petite-patisserie",
    name: "Petite Patisserie",
    description: null,
    tier: "free",
    sortOrder: 20,
    active: true,
  },
  {
    id: 3,
    code: "folio-rouge",
    name: "Plexi Rouge",
    description: null,
    tier: "free",
    sortOrder: 30,
    active: true,
  },
  {
    id: 4,
    code: "lucite-gris",
    name: "Lucite Gris",
    description: null,
    tier: "free",
    sortOrder: 40,
    active: true,
  },
  {
    id: 5,
    code: "rubric",
    name: "Rubric",
    description: null,
    tier: "free",
    sortOrder: 50,
    active: true,
  },
  {
    id: 6,
    code: "bigarade",
    name: "Bigarade",
    description: null,
    tier: "free",
    sortOrder: 60,
    active: true,
  },
  {
    id: 7,
    code: "elixir",
    name: "Elixir",
    description: null,
    tier: "free",
    sortOrder: 70,
    active: true,
  },
  {
    id: 8,
    code: "tech-gourmet",
    name: "Tech.Gourmet",
    description: null,
    tier: "free",
    sortOrder: 80,
    active: true,
  },
  {
    id: 9,
    code: "modern-bistro",
    name: "Modern Bistro",
    description: null,
    tier: "free",
    sortOrder: 90,
    active: true,
  },
  {
    id: 10,
    code: "clever-dish-scribe",
    name: "Clever Dish Scribe",
    description: null,
    tier: "free",
    sortOrder: 100,
    active: true,
  },
  {
    id: 11,
    code: "maison-noir",
    name: "Maison Noir",
    description: null,
    tier: "free",
    sortOrder: 110,
    active: true,
  },
  {
    id: 12,
    code: "kahve-sokagi",
    name: "Köfteli Usta",
    description: null,
    tier: "free",
    sortOrder: 120,
    active: true,
  },
  {
    id: 13,
    code: "lilas-doux",
    name: "Lilas Doux",
    description: null,
    tier: "free",
    sortOrder: 130,
    active: true,
  },
  {
    id: 101,
    code: "petek-waffle",
    name: "Petek Waffle",
    description: null,
    tier: "premium",
    sortOrder: 10,
    active: true,
  },
  {
    id: 102,
    code: "vens-coffee",
    name: "Vens Coffee",
    description: null,
    tier: "premium",
    sortOrder: 20,
    active: true,
  },
  {
    id: 103,
    code: "tavsan-coffee",
    name: "Tavşan Coffee",
    description: null,
    tier: "premium",
    sortOrder: 30,
    active: true,
  },
] as const satisfies readonly MenuThemeRecord[];

export type MenuThemeCode = (typeof MENU_THEME_CATALOG)[number]["code"];

const CATALOG_BY_CODE = Object.fromEntries(MENU_THEME_CATALOG.map((row) => [row.code, row])) as Record<
  MenuThemeCode,
  (typeof MENU_THEME_CATALOG)[number]
>;

const CATALOG_BY_ID = Object.fromEntries(MENU_THEME_CATALOG.map((row) => [row.id, row])) as Record<
  number,
  (typeof MENU_THEME_CATALOG)[number]
>;

export function getMenuThemeCatalogEntryByCode(code: string) {
  return CATALOG_BY_CODE[code as MenuThemeCode] ?? null;
}

export function getMenuThemeCatalogEntryById(id: number) {
  return CATALOG_BY_ID[id] ?? null;
}

export function listMenuThemesByTier(tier: MenuThemeRecord["tier"]) {
  return MENU_THEME_CATALOG.filter((row) => row.tier === tier && row.active).slice().sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}
