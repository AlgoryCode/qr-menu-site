"use client";

import { createContext, useContext, type ReactNode } from "react";

import { themeAssetUrl } from "@/lib/theme-pack";
import { BIGARADE_CATEGORY_MARKS } from "../bigarade/styles";
import { ELIXIR_CATEGORY_MARKS } from "../elixir/styles";
import { FOLIO_CATEGORY_MARKS } from "../folio-rouge/styles";
import { LUCITE_CATEGORY_MARKS } from "../lucite-gris/styles";
import { RUBRIC_CATEGORY_MARKS } from "../rubric/styles";
import { PETITE_CATEGORY_MARKS } from "../petite-patisserie/styles";
import { CLEVER_DISH_SCRIBE_CATEGORY_MARKS } from "../clever-dish-scribe/styles";
import { MAISON_NOIR_CATEGORY_MARKS } from "../maison-noir/styles";
import { MODERN_BISTRO_CATEGORY_MARKS } from "../modern-bistro/styles";
import { TECH_GOURMET_CATEGORY_MARKS } from "../tech-gourmet/styles";
import { LILAS_DOUX_CATEGORY_MARKS } from "../lilas-doux/styles";
import { KAHVE_SOKAGI_CATEGORY_MARKS } from "../kahve-sokagi/styles";
import { PETEK_WAFFLE_CATEGORY_MARKS } from "../petek-waffle/styles";
import { ThemeStyles } from "./theme-styles";

export type PublicMenuThemeId =
  | "luxury"
  | "petite-patisserie"
  | "folio-rouge"
  | "lucite-gris"
  | "rubric"
  | "bigarade"
  | "elixir"
  | "tech-gourmet"
  | "modern-bistro"
  | "clever-dish-scribe"
  | "maison-noir"
  | "kahve-sokagi"
  | "lilas-doux"
  | "petek-waffle"
  | "vens-coffee";

export type PublicMenuThemeLayout = "classic" | "editorial" | "elixir";
export type PublicMenuHeroLogoPlacement = "center" | "start";
export type PublicMenuProductThumb = "photo" | "icon";

export type PublicMenuThemeChrome = {
  id: PublicMenuThemeId;
  layout: PublicMenuThemeLayout;
  rootClassName: string;
  footerKicker: string;
  defaultSlogan: string;
  heroImage: string;
  heroLogoPlacement: PublicMenuHeroLogoPlacement;
  productThumb: PublicMenuProductThumb;
  reservationBackgroundUrl: string;
  contactBackgroundUrl: string;
  feedbackBackgroundUrl: string;
  loadingBg: string;
  categoryMarks: readonly string[];
};

const LUXURY_CHROME: PublicMenuThemeChrome = {
  id: "luxury",
  layout: "editorial",
  rootClassName: "luxury-menu",
  footerKicker: "Fine dining",
  defaultSlogan: "Mevsimin en taze malzemeleriyle hazırlanan modern mutfak.",
  heroImage: themeAssetUrl("luxury", "reservation-bg.png"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("luxury", "reservation-bg.png"),
  contactBackgroundUrl: themeAssetUrl("luxury", "contact-bg.png"),
  feedbackBackgroundUrl: themeAssetUrl("luxury", "feedback-bg.png"),
  loadingBg: "#D4CFC4",
  categoryMarks: ["◐", "◆", "◇", "◈", "❋", "✦", "◉"],
};

const PETITE_CHROME: PublicMenuThemeChrome = {
  id: "petite-patisserie",
  layout: "classic",
  rootClassName: "petite-menu",
  footerKicker: "Petite pâtisserie",
  defaultSlogan: "Günlük hamur, yumuşak mint ve vitrine taze tatlılar.",
  heroImage: themeAssetUrl("petite-patisserie", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("petite-patisserie", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("petite-patisserie", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("petite-patisserie", "hero.svg"),
  loadingBg: "#F9F6EE",
  categoryMarks: PETITE_CATEGORY_MARKS,
};

const FOLIO_CHROME: PublicMenuThemeChrome = {
  id: "folio-rouge",
  layout: "classic",
  rootClassName: "folio-menu",
  footerKicker: "Plexi Rouge",
  defaultSlogan: "Beyaz mat metal, yakut pleksi, sakin bir masa.",
  heroImage: themeAssetUrl("folio-rouge", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("folio-rouge", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("folio-rouge", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("folio-rouge", "hero.svg"),
  loadingBg: "#F4F1EC",
  categoryMarks: FOLIO_CATEGORY_MARKS,
};

const LUCITE_CHROME: PublicMenuThemeChrome = {
  id: "lucite-gris",
  layout: "classic",
  rootClassName: "lucite-menu",
  footerKicker: "Lucite Gris",
  defaultSlogan: "Dumanlı lucite, fırçalanmış pirinç, sakin bir bar masası.",
  heroImage: themeAssetUrl("lucite-gris", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("lucite-gris", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("lucite-gris", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("lucite-gris", "hero.svg"),
  loadingBg: "#D6D4D0",
  categoryMarks: LUCITE_CATEGORY_MARKS,
};

const RUBRIC_CHROME: PublicMenuThemeChrome = {
  id: "rubric",
  layout: "editorial",
  rootClassName: "rubric-menu",
  footerKicker: "Rubric",
  defaultSlogan: "Yumuşak kırık beyaz, sıkı ızgara, derin kızıl bir işaret.",
  heroImage: themeAssetUrl("rubric", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("rubric", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("rubric", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("rubric", "hero.svg"),
  loadingBg: "#F6F4F0",
  categoryMarks: RUBRIC_CATEGORY_MARKS,
};

const BIGARADE_CHROME: PublicMenuThemeChrome = {
  id: "bigarade",
  layout: "editorial",
  rootClassName: "bigarade-menu",
  footerKicker: "Bigarade",
  defaultSlogan: "Turunç kabuğu, sıcak kâğıt, net bir sipariş ızgarası.",
  heroImage: themeAssetUrl("bigarade", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("bigarade", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("bigarade", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("bigarade", "hero.svg"),
  loadingBg: "#FFF4EA",
  categoryMarks: BIGARADE_CATEGORY_MARKS,
};

const ELIXIR_CHROME: PublicMenuThemeChrome = {
  id: "elixir",
  layout: "elixir",
  rootClassName: "elixir-menu",
  footerKicker: "Elixir",
  defaultSlogan: "Gece mavisi, lavanta cam, yumuşak bir keşif.",
  heroImage: themeAssetUrl("elixir", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("elixir", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("elixir", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("elixir", "hero.svg"),
  loadingBg: "#10102e",
  categoryMarks: ELIXIR_CATEGORY_MARKS,
};

const TECH_GOURMET_CHROME: PublicMenuThemeChrome = {
  id: "tech-gourmet",
  layout: "editorial",
  rootClassName: "tech-gourmet-menu",
  footerKicker: "Tech.Gourmet",
  defaultSlogan: "Hassas mühendislikle hazırlanmış mutfak deneyimleri.",
  heroImage: "",
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: "",
  contactBackgroundUrl: "",
  feedbackBackgroundUrl: "",
  loadingBg: "#131313",
  categoryMarks: TECH_GOURMET_CATEGORY_MARKS,
};

const MODERN_BISTRO_CHROME: PublicMenuThemeChrome = {
  id: "modern-bistro",
  layout: "editorial",
  rootClassName: "modern-bistro-menu",
  footerKicker: "Modern Bistro",
  defaultSlogan: "Temiz arayüz, hızlı keşif, akıcı sipariş deneyimi.",
  heroImage: themeAssetUrl("modern-bistro", "hero-banner.png"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("modern-bistro", "hero-banner.png"),
  contactBackgroundUrl: themeAssetUrl("modern-bistro", "hero-banner.png"),
  feedbackBackgroundUrl: themeAssetUrl("modern-bistro", "hero-banner.png"),
  loadingBg: "#162128",
  categoryMarks: MODERN_BISTRO_CATEGORY_MARKS,
};

const CLEVER_DISH_SCRIBE_CHROME: PublicMenuThemeChrome = {
  id: "clever-dish-scribe",
  layout: "editorial",
  rootClassName: "clever-dish-scribe-menu",
  footerKicker: "Clever Dish Scribe",
  defaultSlogan: "Karanlık arayüz, yeşil vurgular, akıcı mobil keşif.",
  heroImage: themeAssetUrl("clever-dish-scribe", "hero.svg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("clever-dish-scribe", "hero.svg"),
  contactBackgroundUrl: themeAssetUrl("clever-dish-scribe", "hero.svg"),
  feedbackBackgroundUrl: themeAssetUrl("clever-dish-scribe", "hero.svg"),
  loadingBg: "#0a0a0a",
  categoryMarks: CLEVER_DISH_SCRIBE_CATEGORY_MARKS,
};

const MAISON_NOIR_CHROME: PublicMenuThemeChrome = {
  id: "maison-noir",
  layout: "editorial",
  rootClassName: "maison-noir-menu",
  footerKicker: "Maison Noir",
  defaultSlogan:
    "Akşam servisi 19.00 — 24.00 arasındadır. Menümüz mevsimin getirdiği ürünlerle her hafta yeniden yazılır.",
  heroImage: themeAssetUrl("maison-noir", "hero.jpg"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("maison-noir", "hero.jpg"),
  contactBackgroundUrl: themeAssetUrl("maison-noir", "hero.jpg"),
  feedbackBackgroundUrl: themeAssetUrl("maison-noir", "hero.jpg"),
  loadingBg: "#1c1a17",
  categoryMarks: MAISON_NOIR_CATEGORY_MARKS,
};

const KAHVE_SOKAGI_CHROME: PublicMenuThemeChrome = {
  id: "kahve-sokagi",
  layout: "classic",
  rootClassName: "kahve-sokagi-menu",
  footerKicker: "Köfteli Usta",
  defaultSlogan: "Kömür ateşinde geleneksel sokak lezzetleri.",
  heroImage: themeAssetUrl("kahve-sokagi", "hero-storefront.png"),
  heroLogoPlacement: "center",
  productThumb: "photo",
  reservationBackgroundUrl: themeAssetUrl("kahve-sokagi", "hero-storefront.png"),
  contactBackgroundUrl: themeAssetUrl("kahve-sokagi", "hero-storefront.png"),
  feedbackBackgroundUrl: themeAssetUrl("kahve-sokagi", "hero-storefront.png"),
  loadingBg: "#fbf9f5",
  categoryMarks: KAHVE_SOKAGI_CATEGORY_MARKS,
};

const LILAS_DOUX_CHROME: PublicMenuThemeChrome = {
  id: "lilas-doux",
  layout: "editorial",
  rootClassName: "modern-bistro-menu lilas-doux-menu",
  footerKicker: "Bubble Waffle",
  defaultSlogan: "Lezzetin bubble hali!",
  heroImage: "",
  heroLogoPlacement: "start",
  productThumb: "icon",
  reservationBackgroundUrl: "",
  contactBackgroundUrl: "",
  feedbackBackgroundUrl: "",
  loadingBg: "#fbf7fb",
  categoryMarks: LILAS_DOUX_CATEGORY_MARKS,
};

const PETEK_WAFFLE_CHROME: PublicMenuThemeChrome = {
  id: "petek-waffle",
  layout: "classic",
  rootClassName: "petek-waffle-menu",
  footerKicker: "Petek Waffle",
  defaultSlogan: "Siparişte hamurdan pişirilir, sıcak gelir.",
  heroImage: "",
  heroLogoPlacement: "center",
  productThumb: "icon",
  reservationBackgroundUrl: "",
  contactBackgroundUrl: "",
  feedbackBackgroundUrl: "",
  loadingBg: "#fff3f5",
  categoryMarks: PETEK_WAFFLE_CATEGORY_MARKS,
};

const VENS_COFFEE_CHROME: PublicMenuThemeChrome = {
  ...PETEK_WAFFLE_CHROME,
  id: "vens-coffee",
  footerKicker: "Vens Coffee",
};

const CHROME_BY_ID: Record<PublicMenuThemeId, PublicMenuThemeChrome> = {
  luxury: LUXURY_CHROME,
  "petite-patisserie": PETITE_CHROME,
  "folio-rouge": FOLIO_CHROME,
  "lucite-gris": LUCITE_CHROME,
  rubric: RUBRIC_CHROME,
  bigarade: BIGARADE_CHROME,
  elixir: ELIXIR_CHROME,
  "tech-gourmet": TECH_GOURMET_CHROME,
  "modern-bistro": MODERN_BISTRO_CHROME,
  "clever-dish-scribe": CLEVER_DISH_SCRIBE_CHROME,
  "maison-noir": MAISON_NOIR_CHROME,
  "kahve-sokagi": KAHVE_SOKAGI_CHROME,
  "lilas-doux": LILAS_DOUX_CHROME,
  "petek-waffle": PETEK_WAFFLE_CHROME,
  "vens-coffee": VENS_COFFEE_CHROME,
};

export function getPublicMenuThemeChrome(themeId: string): PublicMenuThemeChrome {
  if (themeId in CHROME_BY_ID) {
    return CHROME_BY_ID[themeId as PublicMenuThemeId];
  }
  return LUXURY_CHROME;
}

const PublicMenuThemeContext = createContext<PublicMenuThemeChrome>(LUXURY_CHROME);

export function PublicMenuThemeProvider({
  themeId,
  children,
}: {
  themeId: string;
  children: ReactNode;
}) {
  const value = getPublicMenuThemeChrome(themeId);
  return (
    <PublicMenuThemeContext.Provider value={value}>
      <ThemeStyles themeId={value.id} />
      {children}
    </PublicMenuThemeContext.Provider>
  );
}

export function usePublicMenuTheme(): PublicMenuThemeChrome {
  return useContext(PublicMenuThemeContext);
}
