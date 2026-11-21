"use client";

import { useMemo } from "react";
import { Search } from "lucide-react";

import type { MenuProductApiItem, MenuProfileApiItem } from "@/lib/api";
import type { TaxonomyNavNode } from "@/components/menu-templates/types";
import { MenuCategoryName } from "@/themes/shared/MenuCategoryName";
import { MenuCategoryScrollSentinel } from "@/themes/shared/MenuCategoryScrollSentinel";
import { MenuCampaignRail } from "@/themes/shared/MenuCampaignRail";
import { MenuProductScrollSentinel } from "@/themes/shared/MenuProductScrollSentinel";
import { usePopularProducts } from "@/themes/shared/campaign-product-context";
import { useMenuLocale } from "@/themes/shared/menu-locale";
import { usePublicMenuTheme } from "@/themes/shared/public-menu-theme";

import {
  MODERN_BISTRO_POPULAR_TAB,
  type ModernBistroHomeTab,
  modernBistroHomeProducts,
} from "./category-utils";
import { ModernBistroCategoryRail } from "./CategoryRail";
import { ModernBistroHomeProductList } from "./HomeProductList";

type HomeViewProps = {
  menu: MenuProfileApiItem;
  categories: TaxonomyNavNode[];
  products: MenuProductApiItem[];
  searchQuery: string;
  activeTab: ModernBistroHomeTab;
  onSearchChange: (value: string) => void;
  onSelectTab: (tab: ModernBistroHomeTab) => void;
  onOpenProduct: (product: MenuProductApiItem) => void;
};

export function ModernBistroHomeView({
  menu,
  categories,
  products,
  searchQuery,
  activeTab,
  onSearchChange,
  onSelectTab,
  onOpenProduct,
}: HomeViewProps) {
  const { t } = useMenuLocale();
  const theme = usePublicMenuTheme();
  const campaignsFirst = theme.heroLogoPlacement === "start";
  const popular = usePopularProducts();
  const visibleProducts = useMemo(() => {
    if (activeTab.type === MODERN_BISTRO_POPULAR_TAB) return popular;
    return modernBistroHomeProducts(products, categories, activeTab);
  }, [activeTab, categories, popular, products]);
  const hasPopular = popular.length > 0;
  const showSections =
    Boolean(theme.homeSections) &&
    activeTab.type === MODERN_BISTRO_POPULAR_TAB &&
    !searchQuery.trim();
  const showPopularEmpty =
    activeTab.type === MODERN_BISTRO_POPULAR_TAB && !hasPopular && !showSections;
  const sections = useMemo(() => {
    if (!showSections) return [];
    return categories
      .filter((category) => category.kind === "main")
      .map((category) => ({
        category,
        products: modernBistroHomeProducts(products, categories, {
          type: "category",
          categoryId: category.categoryId,
        }),
      }))
      .filter((section) => section.products.length > 0);
  }, [categories, products, showSections]);

  const search = (
    <div className="mx-auto max-w-xl px-4 pt-3 sm:px-6">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mb-muted)]"
          strokeWidth={2}
          aria-hidden
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.searchCategories}
          className="w-full rounded-full border border-[var(--mb-border)] bg-[var(--mb-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--mb-fg)] outline-none transition-shadow placeholder:text-[var(--mb-muted)] focus:border-[var(--mb-primary)] focus:ring-2 focus:ring-[var(--mb-primary)]/10"
        />
      </div>
    </div>
  );

  const campaigns = (
    <div className="mx-auto max-w-xl px-4 pt-3 sm:px-6">
      <MenuCampaignRail />
    </div>
  );

  return (
    <div data-mb-view="home">
      {campaignsFirst ? (
        <>
          {campaigns}
          {search}
        </>
      ) : (
        <>
          {search}
          {campaigns}
        </>
      )}

      <div data-mb-rail-wrap="" className="mx-auto max-w-xl px-4 pt-3 sm:px-6">
        <ModernBistroCategoryRail
          publicId={menu.publicId ?? ""}
          categories={categories}
          products={products}
          activeTab={activeTab}
          searchQuery={searchQuery}
          onSelectTab={onSelectTab}
        />
      </div>

      <main className="mx-auto max-w-xl px-4 py-5 sm:px-6">
        {showPopularEmpty ? (
          <div data-mb-empty="" className="mb-5 rounded-2xl border border-dashed border-[var(--mb-border)] bg-[var(--mb-surface)] px-4 py-5 text-center text-sm text-[var(--mb-muted)]">
            {t.noPopularProducts}
          </div>
        ) : null}

        {showSections ? (
          <div className="space-y-8">
            {hasPopular ? (
              <section data-mb-section="">
                <div data-mb-section-head="" className="mb-3 flex items-baseline justify-between gap-3">
                  <h2 className="text-lg font-bold text-[var(--mb-fg)]">{t.popular}</h2>
                  <span className="text-xs text-[var(--mb-muted)]">
                    {popular.length} {t.productCount}
                  </span>
                </div>
                <ModernBistroHomeProductList products={popular} onOpenProduct={onOpenProduct} />
              </section>
            ) : null}
            {sections.map(({ category, products: sectionProducts }) => (
              <section key={category.categoryId} data-mb-section="">
                <div data-mb-section-head="" className="mb-3 flex items-baseline justify-between gap-3">
                  <h2 className="min-w-0 truncate text-lg font-bold text-[var(--mb-fg)]">
                    <MenuCategoryName name={category.name} />
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab({ type: "category", categoryId: category.categoryId });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="shrink-0 text-xs font-semibold text-[var(--mb-primary)]"
                  >
                    {sectionProducts.length} {t.productCount}
                  </button>
                </div>
                <ModernBistroHomeProductList products={sectionProducts} onOpenProduct={onOpenProduct} />
              </section>
            ))}
          </div>
        ) : visibleProducts.length > 0 ? (
          <ModernBistroHomeProductList products={visibleProducts} onOpenProduct={onOpenProduct} />
        ) : activeTab.type === "category" ? (
          <p className="py-16 text-center text-sm text-[var(--mb-muted)]">
            {t.noCategoryProducts}
          </p>
        ) : null}

        <MenuProductScrollSentinel className="flex min-h-8 items-center justify-center py-4 text-xs text-[var(--mb-muted)]" />
        <MenuCategoryScrollSentinel className="flex min-h-2 items-center justify-center" />
      </main>
    </div>
  );
}
