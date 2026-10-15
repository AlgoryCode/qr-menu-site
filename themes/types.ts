import type { ComponentType } from "react";

import type { MenuTemplateProps } from "@/components/menu-templates/types";

export type ThemeTier = "free" | "premium";

/** Row shape for `menu_theme` (see `/menu/themes` API). */
export type MenuThemeRecord = {
  id: number;
  code: string;
  name: string;
  description?: string | null;
  tier: ThemeTier;
  sortOrder: number;
  active: boolean;
};

export type MenuThemePackage = MenuThemeRecord & {
  previewClassName: string;
  Component: ComponentType<MenuTemplateProps>;
};
