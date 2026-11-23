"use client";

import Link from "next/link";
import { UtensilsCrossed } from "lucide-react";

import type { MenuProfileApiItem } from "@/lib/api";
import { resolveMenuLogoUrl } from "@/lib/menu-assets";
import { buildPublicMenuCatalogPath } from "@/lib/public-menu-paths";
import { GoogleReviewsExternalLink } from "@/themes/shared/GoogleReviewsExternalLink";
import { MenuSocialLinks } from "@/themes/shared/MenuSocialLinks";
import { resolveKahveSokagiGoogleReviewsUrl } from "@/themes/free/kahve-sokagi/google-reviews-default";
import {
  KAHVE_SOKAGI_HERO_IMAGE,
  KAHVE_SOKAGI_LOGO,
} from "@/themes/free/kahve-sokagi/styles";
import { useMenuThemePackAssetUrl } from "@/themes/shared/MenuThemePackProvider";
import { useMenuLocale } from "@/themes/shared/menu-locale";
import { usePublicMenuTheme } from "@/themes/shared/public-menu-theme";

type PublicMenuEntryHubProps = {
  menu: MenuProfileApiItem;
  identifier: string;
  tableToken?: string;
};

export function PublicMenuEntryHub({ menu, identifier, tableToken }: PublicMenuEntryHubProps) {
  const { t } = useMenuLocale();
  const theme = usePublicMenuTheme();
  const isKahve = theme.id === "kahve-sokagi";
  const businessName = menu.businessName?.trim() || "Menü";
  const kahveHero = useMenuThemePackAssetUrl("hero", KAHVE_SOKAGI_HERO_IMAGE);
  const kahveLogo = useMenuThemePackAssetUrl("logo", KAHVE_SOKAGI_LOGO);
  const logoSrc =
    resolveMenuLogoUrl(menu.logoUrl) || (isKahve ? kahveHero || kahveLogo : null);
  const menuHref = buildPublicMenuCatalogPath(identifier, { tableToken });
  const googleReviewsUrl = isKahve
    ? resolveKahveSokagiGoogleReviewsUrl(menu.googleReviewsUrl)
    : menu.googleReviewsUrl?.trim() || null;

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center px-5 py-10">
      <div className="w-full max-w-[480px] space-y-8 text-center">
        <div className="space-y-4">
          {logoSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoSrc}
              alt={businessName}
              className={
                isKahve
                  ? "mx-auto max-h-48 w-full max-w-sm object-contain px-2"
                  : "mx-auto h-24 w-24 rounded-2xl object-cover shadow-sm"
              }
            />
          ) : (
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--lx-border)] bg-[var(--lx-card)] font-display text-3xl font-bold text-[var(--ks-secondary,var(--lx-gold))]">
              {businessName.slice(0, 1).toUpperCase()}
            </div>
          )}
          {!isKahve ? (
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--lx-muted)]">
                {businessName}
              </p>
              {menu.slogan?.trim() ? (
                <p className="text-sm text-[var(--lx-muted)]">{menu.slogan.trim()}</p>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href={menuHref}
            className={
              isKahve
                ? "inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--ks-primary)] px-5 py-4 text-base font-bold text-white shadow-[var(--ks-shadow)] transition active:scale-[0.99]"
                : "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-gold px-5 py-4 text-base font-semibold text-[var(--lx-primary-fg)] shadow-sm transition hover:opacity-90"
            }
          >
            <UtensilsCrossed className="h-5 w-5" strokeWidth={2} />
            {t.menuTitle}
          </Link>
          {googleReviewsUrl ? (
            <GoogleReviewsExternalLink
              url={googleReviewsUrl}
              variant={isKahve ? "kahve" : "outline"}
              label="Google Yorumlar"
              className={
                isKahve
                  ? "rounded-2xl px-5 py-4 text-base font-bold"
                  : "rounded-xl px-5 py-4 text-base font-semibold"
              }
            />
          ) : null}
        </div>

        <MenuSocialLinks
          links={menu.socialLinks}
          itemClassName={
            isKahve
              ? "border-[var(--ks-secondary)] bg-white text-[var(--ks-secondary)] hover:border-[var(--ks-primary)] hover:text-[var(--ks-primary)]"
              : undefined
          }
        />
      </div>
    </div>
  );
}
