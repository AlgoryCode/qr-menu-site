"use client";

import type { MenuTemplateProps } from "@/components/menu-templates/types";
import { ModernBistroMenuTemplate } from "@/themes/free/modern-bistro";

/** Tavşan Coffe'ye özel tema: Modern Bistro yerleşimi, turuncu-beyaz ferah palet. */
export function TavsanCoffeeMenuTemplate(props: MenuTemplateProps) {
  return <ModernBistroMenuTemplate {...props} />;
}
