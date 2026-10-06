"use client";

import { resolveMenuThemeId, getMenuTemplate } from "./registry";
import { MenuThemeLayout } from "./MenuThemeLayout";
import type { MenuTemplateProps } from "./types";

/**
 * Tek tema giriş noktası.
 *
 * Public menu API'sinden gelen themeId burada normalize edilir ve ilgili
 * tema klasöründeki component render edilir. Bilinmeyen themeId'ler güvenli
 * olarak varsayılan temaya düşer.
 */
export type MenuThemeManagerProps = MenuTemplateProps & {
  themeId: string;
};

export function MenuThemeManager({ themeId, ...templateProps }: MenuThemeManagerProps) {
  const resolvedThemeId = resolveMenuThemeId(themeId);
  const { Component } = getMenuTemplate(resolvedThemeId);

  return (
    <MenuThemeLayout themeId={resolvedThemeId}>
      <Component {...templateProps} />
    </MenuThemeLayout>
  );
}
