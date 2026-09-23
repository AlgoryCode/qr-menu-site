"use client";

import { Suspense, useEffect, useMemo } from "react";

import { useGoogleTranslateOptional } from "@/components/google-translate-provider";
import { useMenuProductSession } from "@/hooks/use-menu-product-session";
import { useIsPublicMenuCatalog } from "@/hooks/use-public-menu-navigation";
import { useMenuVisitAnalytics } from "@/hooks/use-menu-visit-analytics";
import {
  collectMenuProfileTexts,
  localizeMenuProfile,
} from "@/lib/menu-content-i18n";
import {
  menuGuestScopeKey,
  resolveMenuGuestDefaults,
} from "@/lib/menu-guest-defaults";

import { MenuThemeLayout } from "./MenuThemeLayout";
import { MenuChefFab } from "./chef";
import { getMenuTemplate } from "./registry";
import {
  CustomerAccountMenu,
  CampaignProductIdsProvider,
  MenuCurrencyProvider,
  MenuLocaleProvider,
  MenuProductNavigatorProvider,
  OrderingProvider,
  PublicMenuDataProvider,
  PublicMenuLandingSurface,
  PublicMenuThemeProvider,
  SharedMenuChrome,
  useMenuLocale,
  useMenuProductFeed,
  useMenuCategoryFeed,
} from "./shared";
import type { MenuTemplateRendererProps } from "./types";
import { GoogleTranslateProvider } from "@/components/google-translate-provider";

const EMPTY_DICT: Record<string, string> = {};

function MenuTemplateBody({
  menu,
  themeId,
  analytics,
  identifier,
}: Omit<
  MenuTemplateRendererProps,
  | "products"
  | "productPage"
  | "productSize"
  | "productTotalElements"
  | "productHasNext"
  | "categories"
  | "categoryPage"
  | "categorySize"
  | "categoryTotalElements"
  | "categoryHasNext"
> & {
  analytics: ReturnType<typeof useMenuVisitAnalytics>;
  identifier: string;
}) {
  const catalog = useIsPublicMenuCatalog();
  const { products } = useMenuProductFeed();
  const { categories } = useMenuCategoryFeed();
  const { Component } = getMenuTemplate(themeId);
  const i18n = useGoogleTranslateOptional();
  const ensureTranslations = i18n?.ensureTranslations;
  const translate = i18n?.translate;
  const dict = i18n?.dict ?? EMPTY_DICT;
  const profileTexts = useMemo(() => collectMenuProfileTexts(menu), [menu]);

  useEffect(() => {
    void ensureTranslations?.(profileTexts);
  }, [ensureTranslations, profileTexts]);

  const localizedMenu = useMemo(
    () => localizeMenuProfile(menu, dict, translate),
    [dict, menu, translate],
  );

  if (!catalog) {
    return (
      <MenuThemeLayout themeId={themeId}>
        <PublicMenuLandingSurface menu={localizedMenu} identifier={identifier} />
      </MenuThemeLayout>
    );
  }

  return (
    <MenuThemeLayout themeId={themeId}>
      <Component
        menu={localizedMenu}
        products={products}
        categories={categories}
        analytics={analytics}
      />
    </MenuThemeLayout>
  );
}

function MenuShell({
  menu,
  products,
  categories = [],
  themeId,
  identifier,
  productPage = 0,
  productSize = 20,
  productTotalElements = 0,
  productHasNext = false,
  categoryPage = 0,
  categorySize = 50,
  categoryHasNext = false,
}: MenuTemplateRendererProps) {
  const publicId = identifier ?? menu.publicId ?? "";
  const analytics = useMenuVisitAnalytics(publicId);
  const { dir } = useMenuLocale();
  const catalog = useIsPublicMenuCatalog();
  useMenuProductSession(publicId, productTotalElements, catalog);

  return (
    <PublicMenuThemeProvider themeId={themeId}>
      <div dir={dir}>
        <PublicMenuDataProvider
          publicId={publicId}
          initialCategories={categories}
          initialProducts={products}
          categoryPage={categoryPage}
          categorySize={categorySize}
          categoryHasNext={categoryHasNext}
          productPage={productPage}
          productSize={productSize}
          productHasNext={productHasNext}
        >
          <MenuProductNavigatorProvider>
            <Suspense fallback={null}>
              <OrderingProvider identifier={publicId} publicId={publicId}>
                <CampaignProductIdsProvider identifier={publicId}>
                  <CustomerAccountMenu publicId={publicId}>
                    <MenuTemplateBody
                      menu={menu}
                      themeId={themeId}
                      analytics={analytics}
                      identifier={publicId}
                    />
                    {catalog ? <SharedMenuChrome publicId={publicId} /> : null}
                    {catalog &&
                    themeId !== "maison-noir" &&
                    themeId !== "modern-bistro" &&
                    themeId !== "kahve-sokagi" ? (
                      <MenuChefFab
                        publicId={publicId}
                        chefName={menu.chefName}
                        chefDisplayName={menu.chefDisplayName}
                        chefAvatarUrl={menu.chefAvatarUrl}
                      />
                    ) : null}
                  </CustomerAccountMenu>
                </CampaignProductIdsProvider>
              </OrderingProvider>
            </Suspense>
          </MenuProductNavigatorProvider>
        </PublicMenuDataProvider>
      </div>
    </PublicMenuThemeProvider>
  );
}

export function MenuTemplateRenderer(props: MenuTemplateRendererProps) {
  const publicId = props.identifier ?? props.menu.publicId ?? "";
  const guestDefaults = resolveMenuGuestDefaults({
    publicId,
    businessName: props.menu.businessName,
    identifier: props.identifier,
  });
  const scopeKey = menuGuestScopeKey(publicId);

  return (
    <MenuLocaleProvider scopeKey={scopeKey} defaultLocale={guestDefaults.locale}>
      <MenuCurrencyProvider scopeKey={scopeKey} defaultCurrency={guestDefaults.currency}>
        <GoogleTranslateProvider>
          <Suspense fallback={null}>
            <MenuShell {...props} />
          </Suspense>
        </GoogleTranslateProvider>
      </MenuCurrencyProvider>
    </MenuLocaleProvider>
  );
}
