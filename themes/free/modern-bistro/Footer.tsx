"use client";

import type { MenuProfileApiItem } from "@/lib/api";
import { visibleSocialLinks } from "@/lib/social-links";
import { GoogleReviewsCard } from "@/themes/shared/GoogleReviewsCard";
import { MenuSocialLinks } from "@/themes/shared/MenuSocialLinks";
import { useMenuLocale } from "@/themes/shared/menu-locale";

type ModernBistroFooterProps = {
  menu: Pick<
    MenuProfileApiItem,
    "businessName" | "phone" | "email" | "address" | "googleReviewsUrl" | "socialLinks"
  >;
};

export function ModernBistroFooter({ menu }: ModernBistroFooterProps) {
  const { t } = useMenuLocale();
  const hasSocial = visibleSocialLinks(menu.socialLinks).length > 0;
  const hasReviews = Boolean(menu.googleReviewsUrl?.trim());

  return (
    <footer className="mt-auto border-t border-[var(--mb-border)] bg-[var(--mb-surface)] px-4 py-6 sm:px-6">
      {hasReviews || hasSocial ? (
        <div className="mb-5 space-y-4">
          <GoogleReviewsCard
            url={menu.googleReviewsUrl}
            className="border-[var(--mb-border)] bg-[var(--mb-bg)] hover:border-[var(--mb-primary)]"
          />
          {hasSocial ? (
            <div className="space-y-2.5">
              <p className="text-center text-[var(--mb-text-2xs)] font-semibold uppercase tracking-[var(--mb-tracking-eyebrow)] text-[var(--mb-muted)]">
                Bizi takip edin
              </p>
              <MenuSocialLinks
                links={menu.socialLinks}
                itemClassName="border-[var(--mb-border)] bg-[var(--mb-bg)] text-[var(--mb-primary)] hover:border-[var(--mb-primary)] hover:bg-[var(--mb-primary)] hover:text-[var(--mb-primary-fg)]"
              />
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--mb-muted)]">{menu.businessName}</p>
          {(menu.phone || menu.address) && (
            <p className="mt-1 text-xs text-[var(--mb-muted)]">
              {[menu.phone, menu.address].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        <p className="text-[11px] text-[var(--mb-muted)]">{t.poweredBy}</p>
      </div>
    </footer>
  );
}
