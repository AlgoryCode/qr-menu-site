import { notFound, redirect } from "next/navigation";

import { MenuTemplateRenderer } from "@/components/menu-templates/MenuTemplateRenderer";
import MenuUnavailableView from "@/components/menu-templates/MenuUnavailableView";
import { loadMenu } from "@/lib/public-menu-fetch";
import { legacyCategoryQueryPath } from "@/lib/public-menu-paths";
import {
  isTarikWafflePreview,
  isVenscoffeeMenu,
  PETEK_WAFFLE_THEME_ID,
  VENS_COFFEE_THEME_ID,
  tarikWaffleMenu,
} from "@/lib/petek-waffle-preview";

export const dynamic = "force-dynamic";

export default async function PublicMenuPage({
  params,
  searchParams,
}: {
  params: Promise<{ publicId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { publicId } = await params;
  const query = await searchParams;
  const canonical = legacyCategoryQueryPath(publicId, query);
  if (canonical) redirect(canonical);
  const rawToken = Array.isArray(query.t) ? query.t[0] : query.t;
  const result = await loadMenu(publicId, { tableToken: rawToken?.trim() || undefined });

  if (result.status === "package_inactive") {
    return <MenuUnavailableView />;
  }
  if (result.status !== "ok") {
    notFound();
  }

  const wafflePreview = isTarikWafflePreview(result.data.menu);
  const venscoffeePetekMenu = isVenscoffeeMenu(result.data.menu);
  const menu = wafflePreview ? tarikWaffleMenu(result.data.menu) : result.data.menu;
  const themeId = wafflePreview
    ? PETEK_WAFFLE_THEME_ID
    : venscoffeePetekMenu
      ? VENS_COFFEE_THEME_ID
      : result.data.themeId;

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
