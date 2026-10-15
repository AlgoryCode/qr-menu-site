"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { fetchMenuThemePack, type MenuThemePackResponse } from "@/lib/menu-theme-pack-api";

type MenuThemePackContextValue = {
  themeCode: string;
  pack: MenuThemePackResponse | null;
  loading: boolean;
  urlForAsset: (assetKey: string, fallbackUrl: string) => string;
  urlForFile: (fileName: string, fallbackUrl: string) => string;
};

const MenuThemePackContext = createContext<MenuThemePackContextValue | null>(null);

/** Tema statik dosyaları site `public/themes` üzerinden; CDN pack URL'leri kullanılmaz. */
function preferLocalThemeAssetUrl(packUrl: string | undefined, fallbackUrl: string): string {
  if (packUrl?.startsWith("/themes/")) return packUrl;
  return fallbackUrl;
}

export function MenuThemePackProvider({
  themeCode,
  children,
}: {
  themeCode: string;
  children: ReactNode;
}) {
  const [pack, setPack] = useState<MenuThemePackResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    void fetchMenuThemePack(themeCode).then((next) => {
      if (!cancelled) {
        setPack(next);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [themeCode]);

  const value = useMemo<MenuThemePackContextValue>(() => {
    const byKey = new Map(pack?.assets.map((asset) => [asset.assetKey, asset.url]) ?? []);
    const byFile = new Map(pack?.assets.map((asset) => [asset.fileName, asset.url]) ?? []);
    return {
      themeCode,
      pack,
      loading,
      urlForAsset: (assetKey, fallbackUrl) =>
        preferLocalThemeAssetUrl(byKey.get(assetKey), fallbackUrl),
      urlForFile: (fileName, fallbackUrl) =>
        preferLocalThemeAssetUrl(byFile.get(fileName), fallbackUrl),
    };
  }, [loading, pack, themeCode]);

  return <MenuThemePackContext.Provider value={value}>{children}</MenuThemePackContext.Provider>;
}

export function useMenuThemePackOptional() {
  return useContext(MenuThemePackContext);
}

export function useMenuThemePackAssetUrl(assetKey: string, fallbackUrl: string): string {
  const ctx = useMenuThemePackOptional();
  if (!ctx) return fallbackUrl;
  return ctx.urlForAsset(assetKey, fallbackUrl);
}
