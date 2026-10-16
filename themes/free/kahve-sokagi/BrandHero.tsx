"use client";

import type { MenuProfileApiItem } from "@/lib/api";
import { resolveMenuLogoUrl } from "@/lib/menu-assets";
import { useMenuLocale } from "@/themes/shared/menu-locale";
import { useMenuThemePackAssetUrl } from "@/themes/shared/MenuThemePackProvider";
import { KAHVE_SOKAGI_HERO_IMAGE, KAHVE_SOKAGI_YERLI_URETIM } from "./styles";

type KahveBrandHeroProps = {
  menu: Pick<MenuProfileApiItem, "businessName" | "logoUrl" | "updatedAt">;
  onBrandClick?: () => void;
};

function formatMenuUpdatedAt(value: string | null | undefined, locale: string): string | null {
  if (!value?.trim()) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function KahveBrandHero({ menu }: KahveBrandHeroProps) {
  const { t, locale } = useMenuLocale();
  const heroFallback = useMenuThemePackAssetUrl("hero", KAHVE_SOKAGI_HERO_IMAGE);
  const yerliUretimSrc = useMenuThemePackAssetUrl("yerli-uretim", KAHVE_SOKAGI_YERLI_URETIM);
  const heroSrc = resolveMenuLogoUrl(menu.logoUrl) || heroFallback;
  const updatedLabel = formatMenuUpdatedAt(menu.updatedAt, locale);

  return (
    <header className="relative w-full overflow-hidden rounded-b-[2rem] shadow-[var(--ks-hero-shadow)]">
      <div className="relative aspect-[5/4] w-full bg-[var(--ks-surface)] sm:aspect-[4/3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroSrc}
          alt={menu.businessName}
          className="absolute inset-0 h-full w-full object-contain object-center p-5 sm:p-7"
        />

        {updatedLabel ? (
          <div className="absolute bottom-3 left-3 z-10 rounded-full border border-[var(--lx-border)] bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[var(--ks-primary)] shadow-sm backdrop-blur-sm sm:bottom-4 sm:left-4 sm:text-[11px]">
            {t.lastUpdated}: {updatedLabel}
          </div>
        ) : null}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={yerliUretimSrc}
          alt="Yerli Üretim"
          className="absolute bottom-3 right-3 z-10 h-9 w-auto rounded-sm shadow-[0_6px_16px_rgba(0,0,0,0.15)] sm:bottom-4 sm:right-4 sm:h-11"
        />
      </div>
    </header>
  );
}
