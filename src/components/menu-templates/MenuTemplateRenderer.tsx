"use client";

import { Suspense, useEffect, useMemo } from "react";

import { useGoogleTranslateOptional } from "@/components/google-translate-provider";
import { useMenuVisitAnalytics } from "@/hooks/use-menu-visit-analytics";
import { useMenuProductSession } from "@/hooks/use-menu-product-session";
import {
  collectMenuProfileTexts,
  localizeMenuProfile,
} from "@/lib/menu-content-i18n";
import {
  menuGuestScopeKey,
  resolveMenuGuestDefaults,
} from "@/lib/menu-guest-defaults";

import { MenuThemeManager } from "./MenuThemeManager";
import { MenuChefFab } from "@/themes/chef";
import { resolveMenuThemeId } from "./registry";
import {
  CustomerAccountMenu,
  CampaignProductIdsProvider,
  MenuCurrencyProvider,
  MenuLocaleProvider,
  MenuProductNavigatorProvider,
  OrderingProvider,
  PublicMenuDataProvider,
  PublicMenuThemeProvider,
  MenuThemePackProvider,
  CartSheetHostProvider,
  SharedMenuChrome,
  useMenuLocale,
  useMenuProductFeed,
  useMenuCategoryFeed,
} from "@/themes/shared";
import type { MenuTemplateRendererProps } from "./types";
import { GoogleTranslateProvider } from "@/components/google-translate-provider";

const EMPTY_DICT: Record<string, string> = {};

function MenuTemplateBody({
  menu,
  themeId,
  analytics,
}: Omit<
  MenuTemplateRendererProps,
  | "products"
  | "productPage"
  | "productSize"
  | "productTotalElements"
  | "productHasNext"
  | "identifier"
  | "categories"
  | "categoryPage"
  | "categorySize"
  | "categoryTotalElements"
  | "categoryHasNext"
  | "campaigns"
  | "chefRecommendations"
  | "popularProducts"
> & {
  analytics: ReturnType<typeof useMenuVisitAnalytics>;
}) {
  const { products } = useMenuProductFeed();
  const { categories } = useMenuCategoryFeed();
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

  return (
    <MenuThemeManager
      themeId={themeId}
      menu={localizedMenu}
      products={products}
      categories={categories}
      analytics={analytics}
    />
  );
}

function MenuShell({
  menu,
  products,
  categories = [],
  themeId,
  identifier,
  productTotalElements,
  campaigns = [],
  chefRecommendations = [],
  popularProducts = [],
}: MenuTemplateRendererProps) {
  const resolvedThemeId = resolveMenuThemeId(themeId);
  const publicId = identifier ?? menu.publicId ?? "";
  const analytics = useMenuVisitAnalytics(publicId);
  const { dir } = useMenuLocale();
  const catalogTotal =
    productTotalElements && productTotalElements > 0
      ? productTotalElements
      : products.length;
  useMenuProductSession(publicId, catalogTotal);

  return (
    <PublicMenuThemeProvider themeId={resolvedThemeId}>
      <MenuThemePackProvider themeCode={resolvedThemeId}>
      <div dir={dir}>
        <PublicMenuDataProvider
          initialCategories={categories}
          initialProducts={products}
        >
          <MenuProductNavigatorProvider>
            <Suspense fallback={null}>
              <OrderingProvider
                identifier={publicId}
                publicId={publicId}
                googleReviewsUrl={menu.googleReviewsUrl}
              >
                <CartSheetHostProvider>
                  <CampaignProductIdsProvider
                    campaigns={campaigns}
                    chefRecommendations={chefRecommendations}
                    popularProducts={popularProducts}
                  >
                    <CustomerAccountMenu publicId={publicId}>
                      <MenuTemplateBody
                        menu={menu}
                        themeId={resolvedThemeId}
                        analytics={analytics}
                      />
                      <SharedMenuChrome publicId={publicId} />
                      {resolvedThemeId !== "maison-noir" &&
                      resolvedThemeId !== "modern-bistro" &&
                      resolvedThemeId !== "kahve-sokagi" &&
                      resolvedThemeId !== "petek-waffle" &&
                      resolvedThemeId !== "vens-coffee" &&
                      resolvedThemeId !== "tavsan-coffee" ? (
                        <MenuChefFab
                          publicId={publicId}
                          chefName={menu.chefName}
                          chefDisplayName={menu.chefDisplayName}
                          chefAvatarUrl={menu.chefAvatarUrl}
                        />
                      ) : null}
                    </CustomerAccountMenu>
                  </CampaignProductIdsProvider>
                </CartSheetHostProvider>
              </OrderingProvider>
            </Suspense>
          </MenuProductNavigatorProvider>
        </PublicMenuDataProvider>
      </div>
      </MenuThemePackProvider>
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
          <MenuShell {...props} />
        </GoogleTranslateProvider>
      </MenuCurrencyProvider>
    </MenuLocaleProvider>
  );
}
