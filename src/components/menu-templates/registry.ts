export {
  DEFAULT_MENU_THEME_ID,
  getMenuTemplate,
  getMenuTemplateOptions,
  getMenuThemePackage,
  isMenuThemeId,
  MENU_THEME_PACKAGES,
  resolveMenuThemeId,
  type MenuThemeId,
} from "@/themes/registry";

export type { MenuThemePackage as MenuTemplateDefinition } from "@/themes/types";

/** @deprecated Use MENU_THEME_PACKAGES */
export { MENU_THEME_PACKAGES as MENU_TEMPLATES } from "@/themes/registry";
