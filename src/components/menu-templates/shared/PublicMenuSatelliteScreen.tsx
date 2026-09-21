"use client";

import { Suspense } from "react";
import type { MenuProfileApiItem } from "@/lib/api";
import { GoogleTranslateProvider } from "@/components/google-translate-provider";
import { usePublicMenuNavigation } from "@/hooks/use-public-menu-navigation";
import {
  menuGuestScopeKey,
  resolveMenuGuestDefaults,
} from "@/lib/menu-guest-defaults";
import type { PublicMenuLandingPanel } from "@/lib/public-menu-paths";

import { LuxurySiteLayout } from "../luxury/LuxurySiteLayout";
import { CustomerAccountMenu } from "./CustomerAccountMenu";
import { MenuCurrencyProvider } from "./menu-currency";
import { MenuLocaleProvider, useMenuLocale } from "./menu-locale";
import { MenuLandingScreens } from "./MenuLandingScreens";
import { PublicMenuThemeProvider, usePublicMenuTheme } from "./public-menu-theme";
import { useMenuFeedback } from "./use-menu-feedback";

type PublicMenuSatelliteScreenProps = {
  menu: MenuProfileApiItem;
  themeId: string;
  identifier: string;
  panel: Exclude<PublicMenuLandingPanel, "landing">;
};

function SatelliteBody({
  menu,
  identifier,
  panel,
}: Omit<PublicMenuSatelliteScreenProps, "themeId">) {
  const { dir } = useMenuLocale();
  const theme = usePublicMenuTheme();
  const { go } = usePublicMenuNavigation(identifier);
  const feedback = useMenuFeedback(
    menu.publicId ?? identifier,
    menu.ratingAvg != null ? Number(menu.ratingAvg) : null,
    menu.ratingCount ?? 0,
  );

  return (
    <div dir={dir}>
      <LuxurySiteLayout menu={menu}>
        <MenuLandingScreens
          menu={menu}
          panel={panel}
          identifier={identifier}
          onBackToLanding={() => go("landing")}
          feedback={feedback.menu}
          reservationBackgroundUrl={theme.reservationBackgroundUrl}
          contactBackgroundUrl={theme.contactBackgroundUrl}
          feedbackBackgroundUrl={theme.feedbackBackgroundUrl}
        />
      </LuxurySiteLayout>
    </div>
  );
}

export function PublicMenuSatelliteScreen({
  menu,
  themeId,
  identifier,
  panel,
}: PublicMenuSatelliteScreenProps) {
  const guestDefaults = resolveMenuGuestDefaults({
    publicId: identifier,
    businessName: menu.businessName,
    identifier,
  });
  const scopeKey = menuGuestScopeKey(identifier);

  return (
    <MenuLocaleProvider scopeKey={scopeKey} defaultLocale={guestDefaults.locale}>
      <MenuCurrencyProvider scopeKey={scopeKey} defaultCurrency={guestDefaults.currency}>
        <GoogleTranslateProvider>
          <PublicMenuThemeProvider themeId={themeId}>
            <CustomerAccountMenu publicId={identifier}>
              <Suspense fallback={null}>
                <SatelliteBody menu={menu} identifier={identifier} panel={panel} />
              </Suspense>
            </CustomerAccountMenu>
          </PublicMenuThemeProvider>
        </GoogleTranslateProvider>
      </MenuCurrencyProvider>
    </MenuLocaleProvider>
  );
}
