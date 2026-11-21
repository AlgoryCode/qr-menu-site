import { MenuTemplateRenderer } from "@/components/menu-templates/MenuTemplateRenderer";
import { PublicMenuHubScreen } from "@/themes/shared/PublicMenuHubScreen";
import { PublicMenuSatelliteScreen } from "@/themes/shared/PublicMenuSatelliteScreen";
import MenuUnavailableView from "@/components/menu-templates/MenuUnavailableView";
import type { MenuProfileApiItem } from "@/lib/api";
import { fetchPublicMenu } from "@/lib/public-menu-fetch";
import {
  isTarikWafflePreview,
  isVenscoffeeMenu,
  PETEK_WAFFLE_THEME_ID,
  tarikWaffleMenu,
  VENS_COFFEE_THEME_ID,
} from "@/lib/petek-waffle-preview";
import { isTavsanCoffeeMenu, TAVSAN_COFFEE_THEME_ID } from "@/lib/tavsan-coffee";
import { enrichKahveSokagiMenuProfile } from "@/themes/free/kahve-sokagi/google-reviews-default";
import type { PublicMenuLandingPanel } from "@/lib/public-menu-paths";
import { notFound } from "next/navigation";

function applyThemeMenuDefaults(menu: MenuProfileApiItem, themeId: string) {
  if (themeId === "kahve-sokagi") {
    return enrichKahveSokagiMenuProfile(menu);
  }
  return menu;
}

function resolvePublicMenuPresentation(menu: MenuProfileApiItem, themeId: string) {
  if (isTavsanCoffeeMenu(menu)) {
    return { menu, themeId: TAVSAN_COFFEE_THEME_ID };
  }
  if (isTarikWafflePreview(menu)) {
    return {
      menu: applyThemeMenuDefaults(tarikWaffleMenu(menu), PETEK_WAFFLE_THEME_ID),
      themeId: PETEK_WAFFLE_THEME_ID,
    };
  }
  if (isVenscoffeeMenu(menu)) {
    return { menu: applyThemeMenuDefaults(menu, VENS_COFFEE_THEME_ID), themeId: VENS_COFFEE_THEME_ID };
  }
  return {
    menu: applyThemeMenuDefaults(menu, themeId),
    themeId,
  };
}

export async function loadPublicMenuPage(
  identifier: string,
  tableToken?: string,
) {
  const result = await fetchPublicMenu(identifier, { tableToken });
  if (result.status === "package_inactive") {
    return result;
  }
  if (result.status !== "ok") {
    notFound();
  }
  return result;
}

export function PublicMenuCatalogView({
  result,
}: {
  result: Extract<Awaited<ReturnType<typeof loadPublicMenuPage>>, { status: "ok" }>;
}) {
  const { menu, themeId } = resolvePublicMenuPresentation(
    result.data.menu,
    result.data.themeId,
  );

  return (
    <MenuTemplateRenderer
      menu={menu}
      products={result.data.products}
      categories={result.data.categories ?? []}
      themeId={themeId}
      identifier={result.publicId}
      productPage={result.data.productPage ?? 0}
      productSize={result.data.productSize ?? result.data.products.length}
      productTotalElements={result.data.productTotalElements ?? result.data.products.length}
      productHasNext={result.data.productHasNext ?? false}
      categoryPage={result.data.categoryPage ?? 0}
      categorySize={result.data.categorySize ?? (result.data.categories ?? []).length}
      categoryTotalElements={result.data.categoryTotalElements}
      categoryHasNext={result.data.categoryHasNext ?? false}
      campaigns={result.data.campaigns ?? []}
      chefRecommendations={result.data.chefRecommendations ?? []}
      popularProducts={result.data.popularProducts ?? []}
    />
  );
}

export function PublicMenuHubView({
  result,
  tableToken,
}: {
  result: Extract<Awaited<ReturnType<typeof loadPublicMenuPage>>, { status: "ok" }>;
  tableToken?: string;
}) {
  const { menu, themeId } = resolvePublicMenuPresentation(
    result.data.menu,
    result.data.themeId,
  );

  return (
    <PublicMenuHubScreen
      menu={menu}
      themeId={themeId}
      identifier={result.publicId}
      tableToken={tableToken}
    />
  );
}

export function PublicMenuUnavailableOrHub({
  result,
  tableToken,
}: {
  result: Awaited<ReturnType<typeof loadPublicMenuPage>>;
  tableToken?: string;
}) {
  if (result.status === "package_inactive") {
    return <MenuUnavailableView />;
  }
  return <PublicMenuHubView result={result} tableToken={tableToken} />;
}

export function PublicMenuUnavailableOrCatalog({
  result,
}: {
  result: Awaited<ReturnType<typeof loadPublicMenuPage>>;
}) {
  if (result.status === "package_inactive") {
    return <MenuUnavailableView />;
  }
  return <PublicMenuCatalogView result={result} />;
}

export async function renderPublicMenuSatellite(
  identifier: string,
  panel: PublicMenuLandingPanel,
) {
  const result = await loadPublicMenuPage(identifier);
  if (result.status === "package_inactive") {
    return <MenuUnavailableView />;
  }
  const { menu, themeId } = resolvePublicMenuPresentation(
    result.data.menu,
    result.data.themeId,
  );

  if (panel === "reviews" && !menu.googleReviewsUrl?.trim()) {
    notFound();
  }

  return (
    <PublicMenuSatelliteScreen
      menu={menu}
      themeId={themeId}
      identifier={result.publicId}
      panel={panel}
    />
  );
}
