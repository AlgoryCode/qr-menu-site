import { MenuTemplateRenderer } from "@/components/menu-templates/MenuTemplateRenderer";
import { PublicMenuSatelliteScreen } from "@/components/menu-templates/shared/PublicMenuSatelliteScreen";
import MenuUnavailableView from "@/components/menu-templates/MenuUnavailableView";
import { fetchPublicMenu } from "@/lib/public-menu-fetch";
import { isVenscoffeeMenu, VENS_COFFEE_THEME_ID } from "@/lib/petek-waffle-preview";
import type { PublicMenuLandingPanel } from "@/lib/public-menu-paths";
import { notFound } from "next/navigation";

function resolvePublicThemeId(menu: { businessName: string }, themeId: string) {
  return isVenscoffeeMenu(menu) ? VENS_COFFEE_THEME_ID : themeId;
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
  return (
    <MenuTemplateRenderer
      menu={result.data.menu}
      products={result.data.products}
      categories={result.data.categories ?? []}
      themeId={resolvePublicThemeId(result.data.menu, result.data.themeId)}
      identifier={result.publicId}
      productPage={result.data.productPage ?? 0}
      productSize={result.data.productSize ?? 20}
      productTotalElements={result.data.productTotalElements ?? result.data.products.length}
      productHasNext={result.data.productHasNext ?? false}
      categoryPage={result.data.categoryPage ?? 0}
      categorySize={result.data.categorySize ?? 50}
      categoryTotalElements={result.data.categoryTotalElements}
      categoryHasNext={result.data.categoryHasNext ?? false}
    />
  );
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
  return (
    <PublicMenuSatelliteScreen
      menu={result.data.menu}
      themeId={resolvePublicThemeId(result.data.menu, result.data.themeId)}
      identifier={result.publicId}
      panel={panel}
    />
  );
}
