"use client";

import { Suspense } from "react";

import type { MenuProfileApiItem } from "@/lib/api";
import { GoogleTranslateProvider } from "@/components/google-translate-provider";
import {
  menuGuestScopeKey,
  resolveMenuGuestDefaults,
} from "@/lib/menu-guest-defaults";

import { MenuCurrencyProvider } from "./menu-currency";
import { MenuLocaleProvider } from "./menu-locale";
import { MenuThemePackProvider } from "./MenuThemePackProvider";
import { PublicMenuEntryHub } from "./PublicMenuEntryHub";
import { PublicMenuThemeProvider, usePublicMenuTheme } from "./public-menu-theme";

type PublicMenuHubScreenProps = {
  menu: MenuProfileApiItem;
  themeId: string;
  identifier: string;
  tableToken?: string;
};

function HubBody({
  menu,
  identifier,
  tableToken,
}: Omit<PublicMenuHubScreenProps, "themeId">) {
  const theme = usePublicMenuTheme();

  return (
    <div data-menu-theme={theme.id} className={`${theme.rootClassName} lx-bg min-h-[100dvh]`}>
      <style>{theme.styles}</style>
      <PublicMenuEntryHub menu={menu} identifier={identifier} tableToken={tableToken} />
    </div>
  );
}

export function PublicMenuHubScreen({
  menu,
  themeId,
  identifier,
  tableToken,
}: PublicMenuHubScreenProps) {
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
            <MenuThemePackProvider themeCode={themeId}>
              <Suspense fallback={null}>
                <HubBody menu={menu} identifier={identifier} tableToken={tableToken} />
              </Suspense>
            </MenuThemePackProvider>
          </PublicMenuThemeProvider>
        </GoogleTranslateProvider>
      </MenuCurrencyProvider>
    </MenuLocaleProvider>
  );
}
