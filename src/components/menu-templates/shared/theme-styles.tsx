import type { ReactNode } from "react";

import { BIGARADE_STYLES } from "../bigarade/styles";
import { CLEVER_DISH_SCRIBE_STYLES } from "../clever-dish-scribe/styles";
import { ELIXIR_STYLES } from "../elixir/styles";
import { FOLIO_STYLES } from "../folio-rouge/styles";
import { KAHVE_SOKAGI_STYLES } from "../kahve-sokagi/styles";
import { LILAS_DOUX_STYLES } from "../lilas-doux/styles";
import { LUCITE_STYLES } from "../lucite-gris/styles";
import { LUXURY_STYLES } from "../luxury/styles";
import { MAISON_NOIR_STYLES } from "../maison-noir/styles";
import { MODERN_BISTRO_STYLES } from "../modern-bistro/styles";
import { PETEK_WAFFLE_STYLES } from "../petek-waffle/styles";
import { PETITE_STYLES } from "../petite-patisserie/styles";
import { RUBRIC_STYLES } from "../rubric/styles";
import { TECH_GOURMET_STYLES } from "../tech-gourmet/styles";

const THEME_STYLES = {
  luxury: LUXURY_STYLES,
  "petite-patisserie": PETITE_STYLES,
  "folio-rouge": FOLIO_STYLES,
  "lucite-gris": LUCITE_STYLES,
  rubric: RUBRIC_STYLES,
  bigarade: BIGARADE_STYLES,
  elixir: ELIXIR_STYLES,
  "tech-gourmet": TECH_GOURMET_STYLES,
  "modern-bistro": MODERN_BISTRO_STYLES,
  "clever-dish-scribe": CLEVER_DISH_SCRIBE_STYLES,
  "maison-noir": MAISON_NOIR_STYLES,
  "kahve-sokagi": KAHVE_SOKAGI_STYLES,
  "lilas-doux": LILAS_DOUX_STYLES,
  "petek-waffle": PETEK_WAFFLE_STYLES,
  "vens-coffee": PETEK_WAFFLE_STYLES,
} as const;

export function themeStylesFor(themeId: string): string {
  if (themeId in THEME_STYLES) {
    return THEME_STYLES[themeId as keyof typeof THEME_STYLES];
  }
  return THEME_STYLES.luxury;
}

export function ThemeStyles({ themeId }: { themeId: string }): ReactNode {
  return <style dangerouslySetInnerHTML={{ __html: themeStylesFor(themeId) }} />;
}
