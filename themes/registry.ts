import { BigaradeMenuTemplate } from "./free/bigarade";
import { CleverDishScribeMenuTemplate } from "./free/clever-dish-scribe";
import { ElixirMenuTemplate } from "./free/elixir";
import { FolioRougeMenuTemplate } from "./free/folio-rouge";
import { KahveSokagiMenuTemplate } from "./free/kahve-sokagi";
import { LilasDouxMenuTemplate } from "./free/lilas-doux";
import { LuciteGrisMenuTemplate } from "./free/lucite-gris";
import { LuxuryMenuTemplate } from "./free/luxury";
import { MaisonNoirMenuTemplate } from "./free/maison-noir";
import { ModernBistroMenuTemplate } from "./free/modern-bistro";
import { PetitePatisserieMenuTemplate } from "./free/petite-patisserie";
import { RubricMenuTemplate } from "./free/rubric";
import { TechGourmetMenuTemplate } from "./free/tech-gourmet";
import { PetekWaffleMenuTemplate } from "./premium/petek-waffle";
import { TavsanCoffeeMenuTemplate } from "./premium/tavsan-coffee";
import { VensCoffeeMenuTemplate } from "./premium/vens-coffee";
import type { MenuThemePackage } from "./types";
import { MENU_THEME_CATALOG, type MenuThemeCode } from "./catalog";

const PREVIEW_BY_CODE: Record<MenuThemeCode, string> = {
  luxury: "bg-[#2a241c] text-[#e8c57a]",
  "petite-patisserie": "bg-[#F9F6EE] text-[#4E7B6C]",
  "folio-rouge": "bg-[#E3E1DD] text-[#B21833]",
  "lucite-gris": "bg-[#D6D4D0] text-[#B08D57]",
  rubric: "bg-[#F6F4F0] text-[#A50021]",
  bigarade: "bg-[#FFF4EA] text-[#FF4F0F]",
  elixir: "bg-[#10102e] text-[#c0c1ff]",
  "tech-gourmet": "bg-[#131313] text-[#b7cbbf]",
  "modern-bistro": "bg-[#fafafa] text-[#111111]",
  "clever-dish-scribe": "bg-[#0a0a0a] text-[#22c55e]",
  "maison-noir": "bg-[#1c1a17] text-[#d4b46a]",
  "kahve-sokagi": "bg-[#fbf9f5] text-[#a23f00]",
  "lilas-doux": "bg-[#fbf7fb] text-[#e0117a]",
  "petek-waffle": "bg-[#fff3f5] text-[#d93f6b]",
  "vens-coffee": "bg-[#fff3f5] text-[#d93f6b]",
  "tavsan-coffee": "bg-[#fff3e8] text-[#e0600d]",
};

const COMPONENT_BY_CODE: Record<MenuThemeCode, MenuThemePackage["Component"]> = {
  luxury: LuxuryMenuTemplate,
  "petite-patisserie": PetitePatisserieMenuTemplate,
  "folio-rouge": FolioRougeMenuTemplate,
  "lucite-gris": LuciteGrisMenuTemplate,
  rubric: RubricMenuTemplate,
  bigarade: BigaradeMenuTemplate,
  elixir: ElixirMenuTemplate,
  "tech-gourmet": TechGourmetMenuTemplate,
  "modern-bistro": ModernBistroMenuTemplate,
  "clever-dish-scribe": CleverDishScribeMenuTemplate,
  "maison-noir": MaisonNoirMenuTemplate,
  "kahve-sokagi": KahveSokagiMenuTemplate,
  "lilas-doux": LilasDouxMenuTemplate,
  "petek-waffle": PetekWaffleMenuTemplate,
  "vens-coffee": VensCoffeeMenuTemplate,
  "tavsan-coffee": TavsanCoffeeMenuTemplate,
};

export const MENU_THEME_PACKAGES: MenuThemePackage[] = MENU_THEME_CATALOG.map((record) => ({
  ...record,
  previewClassName: PREVIEW_BY_CODE[record.code],
  Component: COMPONENT_BY_CODE[record.code],
}));

export type MenuThemeId = MenuThemeCode;

export const DEFAULT_MENU_THEME_ID: MenuThemeId = "luxury";

const PACKAGE_BY_CODE = Object.fromEntries(MENU_THEME_PACKAGES.map((pkg) => [pkg.code, pkg])) as Record<
  MenuThemeId,
  MenuThemePackage
>;

export function isMenuThemeId(value: string): value is MenuThemeId {
  return value in PACKAGE_BY_CODE;
}

export function resolveMenuThemeId(value: unknown): MenuThemeId {
  const raw = typeof value === "string" ? value : "";
  return isMenuThemeId(raw) ? raw : DEFAULT_MENU_THEME_ID;
}

export function getMenuThemePackage(themeId: string): MenuThemePackage {
  return PACKAGE_BY_CODE[resolveMenuThemeId(themeId)];
}

/** @deprecated Use getMenuThemePackage */
export function getMenuTemplate(themeId: string) {
  const pkg = getMenuThemePackage(themeId);
  return {
    id: pkg.code,
    name: pkg.name,
    previewClassName: pkg.previewClassName,
    Component: pkg.Component,
  };
}

export function getMenuTemplateOptions() {
  return MENU_THEME_PACKAGES.map(({ code, name, previewClassName, tier }) => ({
    id: code,
    name,
    previewClassName,
    tier,
  }));
}
