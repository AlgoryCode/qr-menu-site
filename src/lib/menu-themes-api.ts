"use client";

import type { MenuThemeRecord, ThemeTier } from "@/themes/types";
import { getMenuThemeCatalogEntryByCode } from "@/themes/catalog";
import { api } from "@/lib/api/client";

export interface MenuThemePreviewMeta {
  swatch?: string;
}

export interface MenuThemeApiItem extends MenuThemeRecord {
  previewMeta?: MenuThemePreviewMeta | null;
}

export type { ThemeTier };

export async function fetchMenuThemes(): Promise<MenuThemeApiItem[]> {
  const response = await api.get<MenuThemeApiItem[]>("/menu/themes");
  return Array.isArray(response.data) ? response.data : [];
}

export function sortActiveMenuThemes(themes: MenuThemeApiItem[]): MenuThemeApiItem[] {
  return themes
    .filter((theme) => theme.active !== false)
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}

/** Merges API rows with local catalog (tier, paths). Falls back to `free` when unknown. */
export function enrichMenuThemeFromApi(theme: MenuThemeApiItem): MenuThemeApiItem {
  const catalog = getMenuThemeCatalogEntryByCode(theme.code);
  if (!catalog) {
    return { ...theme, tier: theme.tier ?? "free" };
  }
  return {
    ...theme,
    tier: theme.tier ?? catalog.tier,
    name: theme.name || catalog.name,
  };
}

export function sortActiveMenuThemesEnriched(themes: MenuThemeApiItem[]): MenuThemeApiItem[] {
  return sortActiveMenuThemes(themes.map(enrichMenuThemeFromApi));
}
