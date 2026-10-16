"use client";

import { Mail, MapPin, Phone } from "lucide-react";

import type { MenuProfileApiItem } from "@/lib/api";
import { GoogleReviewsExternalLink } from "@/themes/shared/GoogleReviewsExternalLink";

import { usePublicMenuTheme } from "@/themes/shared/public-menu-theme";

import { resolveKahveSokagiGoogleReviewsUrl } from "./google-reviews-default";

type FooterProps = {
  menu: Pick<MenuProfileApiItem, "phone" | "email" | "address" | "googleReviewsUrl">;
};

export function KahveSokagiFooter({ menu }: FooterProps) {
  const { footerKicker } = usePublicMenuTheme();
  const hasContact = Boolean(menu.address || menu.phone || menu.email);
  const googleReviewsUrl = resolveKahveSokagiGoogleReviewsUrl(menu.googleReviewsUrl);

  return (
    <footer className="menu-footer mt-auto border-t border-[var(--lx-border)] pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))]">
      <div className="mx-auto max-w-[480px] px-4 py-7">
        <h2 className="text-center font-display text-lg font-bold text-[var(--ks-primary)]">
          Hakkımızda
        </h2>
        <p className="mt-1 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--ks-secondary)]">
          {footerKicker}
        </p>
        {hasContact ? (
          <div className="mt-4 space-y-2 text-center text-sm text-[var(--lx-muted)]">
            {menu.address ? (
              <p className="flex items-start justify-center gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ks-secondary)]" />
                <span>{menu.address}</span>
              </p>
            ) : null}
            {menu.phone ? (
              <a
                href={`tel:${menu.phone}`}
                className="inline-flex items-center gap-2 hover:text-[var(--lx-fg)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--ks-secondary)]" />
                {menu.phone}
              </a>
            ) : null}
            {menu.email ? (
              <a
                href={`mailto:${menu.email}`}
                className="flex items-center justify-center gap-2 break-all hover:text-[var(--lx-fg)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--ks-secondary)]" />
                {menu.email}
              </a>
            ) : null}
          </div>
        ) : null}
        {googleReviewsUrl ? (
          <div className="mt-5 px-1">
            <GoogleReviewsExternalLink url={googleReviewsUrl} variant="kahve" label="Google Yorumlar" />
          </div>
        ) : null}
        <p className="mt-5 text-center text-xs text-[var(--lx-muted)]">
          AlgoryCode ·{" "}
          <a
            href="https://www.algorycode.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ks-secondary)] underline-offset-2 hover:underline"
          >
            www.algorycode.com
          </a>
        </p>
      </div>
    </footer>
  );
}
