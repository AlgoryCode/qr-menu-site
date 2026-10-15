"use client";

import { api } from "@/lib/api/client";

export type MenuThemePackAsset = {
  assetKey: string;
  fileName: string;
  objectKey: string;
  url: string;
};

export type MenuThemePackResponse = {
  id: number;
  code: string;
  name: string;
  packVersion: string;
  assets: MenuThemePackAsset[];
};

export type PublicMenuThemeSummary = {
  id: number;
  code: string;
  name: string;
  sortOrder: number;
};

export async function fetchPublicMenuThemes(): Promise<PublicMenuThemeSummary[]> {
  const response = await api.get<PublicMenuThemeSummary[]>("/menu/public/themes");
  return Array.isArray(response.data) ? response.data : [];
}

/** qr-service Seaweed pack for a MenuTheme.code (hero, yerli-uretim, …). */
export async function fetchMenuThemePack(themeCode: string): Promise<MenuThemePackResponse | null> {
  const code = themeCode.trim();
  if (!code) return null;
  try {
    const response = await api.get<MenuThemePackResponse>(
      `/menu/public/themes/${encodeURIComponent(code)}/assets`,
    );
    return response.data ?? null;
  } catch {
    return null;
  }
}
