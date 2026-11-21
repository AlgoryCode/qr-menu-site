"use client";

import { LayoutGrid, Star } from "lucide-react";
import { useMemo } from "react";

import { usePublicMenuCategoryStats } from "@/hooks/public-menu/use-public-menu-category-stats";
import { usePopularProducts } from "@/themes/shared/campaign-product-context";
import type { MenuProductApiItem } from "@/lib/api";
import type { TaxonomyNavNode } from "@/components/menu-templates/types";
import { filterProductsByNavNode } from "@/components/menu-templates/types";
import { MenuCategoryName } from "@/themes/shared/MenuCategoryName";
import { useMenuLocale } from "@/themes/shared/menu-locale";
import { usePublicMenuTheme } from "@/themes/shared/public-menu-theme";
import { menuCategoryIcon } from "@/lib/menu-category-icon";
import { cn } from "@/lib/utils";

import {
  MODERN_BISTRO_POPULAR_TAB,
  type ModernBistroHomeTab,
} from "./category-utils";
import { modernBistroCategoryMark } from "./styles";

export type ModernBistroCategoryRailItem = {
  key: string;
  label: string;
  imageUrl: string | null;
  iconKey: string;
  mark: string;
  tab: ModernBistroHomeTab;
  showStar?: boolean;
  /** Popüler ürün yokken "Tümü" sekmesi (homeSections temaları). */
  allTab?: boolean;
};

type ModernBistroCategoryRailProps = {
  publicId: string;
  categories: TaxonomyNavNode[];
  products: MenuProductApiItem[];
  activeTab: ModernBistroHomeTab;
  searchQuery: string;
  onSelectTab: (tab: ModernBistroHomeTab) => void;
};

export function ModernBistroCategoryRail({
  publicId,
  categories,
  products,
  activeTab,
  searchQuery,
  onSelectTab,
}: ModernBistroCategoryRailProps) {
  const { t } = useMenuLocale();
  const theme = usePublicMenuTheme();
  const useIcon = theme.productThumb === "icon";
  const mainCategories = useMemo(
    () =>
      categories
        .filter((category) => category.kind === "main")
        .map((category) => ({
          id: category.mainCategoryId,
          name: category.name,
          sortOrder: category.sortOrder,
          slug: "",
          imageUrl: category.imageUrl ?? null,
          subs: (category.children ?? []).map((sub) => ({
            id: sub.subCategoryId ?? sub.categoryId,
            mainCategoryId: category.mainCategoryId,
            slug: "",
            name: sub.name,
            sortOrder: sub.sortOrder,
          })),
        })),
    [categories],
  );

  const stats = usePublicMenuCategoryStats(publicId, mainCategories, products);
  const popularProducts = usePopularProducts();
  const popularPreview = popularProducts[0];
  const showAllTab = Boolean(theme.homeSections) && popularProducts.length === 0;

  const items = useMemo(() => {
    const normalized = searchQuery.trim().toLocaleLowerCase("tr");
    const popularLabel = showAllTab ? t.all : t.popular;
    const popularMatches =
      !normalized || popularLabel.toLocaleLowerCase("tr").includes(normalized);

    const categoryItems: ModernBistroCategoryRailItem[] = categories
      .filter((category) => category.kind === "main")
      .filter((category) => {
        if (!normalized) return true;
        return category.name.toLocaleLowerCase("tr").includes(normalized);
      })
      .map((category, index) => {
        const stat = stats.get(category.mainCategoryId);
        const loadedProducts = filterProductsByNavNode(products, category).filter(
          (product) => product.available !== false,
        );
        const coverImage =
          stat?.coverImageUrl ??
          category.imageUrl ??
          loadedProducts.find((product) => product.imageUrl)?.imageUrl ??
          null;

        return {
          key: `category-${category.categoryId}`,
          label: category.name,
          imageUrl: coverImage,
          iconKey: category.slug || category.name,
          mark: modernBistroCategoryMark(index + 1),
          tab: { type: "category" as const, categoryId: category.categoryId },
        };
      });

    if (!popularMatches) return categoryItems;

    return [
      {
        key: MODERN_BISTRO_POPULAR_TAB,
        label: popularLabel,
        imageUrl: popularPreview?.imageUrl ?? null,
        iconKey: popularPreview?.mainCategorySlug || popularLabel,
        mark: "★",
        tab: { type: MODERN_BISTRO_POPULAR_TAB },
        showStar: !showAllTab,
        allTab: showAllTab,
      },
      ...categoryItems,
    ];
  }, [categories, popularPreview, products, searchQuery, showAllTab, stats, t.all, t.popular]);

  if (items.length === 0) {
    return (
      <p className="py-3 text-center text-sm text-[var(--mb-muted)]">{t.noSearchCategories}</p>
    );
  }

  const isActive = (tab: ModernBistroHomeTab) => {
    if (tab.type === MODERN_BISTRO_POPULAR_TAB && activeTab.type === MODERN_BISTRO_POPULAR_TAB) {
      return true;
    }
    if (tab.type === "category" && activeTab.type === "category") {
      return tab.categoryId === activeTab.categoryId;
    }
    return false;
  };

  return (
    <div className="-mx-1 flex items-start gap-3 overflow-x-auto px-1 py-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {items.map((item) => {
        const active = isActive(item.tab);
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelectTab(item.tab)}
            data-mb-rail-card=""
            data-active={active ? "true" : "false"}
            className={cn(
              "flex w-[7.75rem] shrink-0 flex-col rounded-2xl bg-[var(--mb-surface)] p-1 text-center shadow-[var(--mb-card-shadow)] transition",
              active
                ? "border-2 border-[var(--mb-primary)]"
                : "border-2 border-[var(--mb-border)]",
            )}
          >
            <span className="relative aspect-square w-full overflow-hidden rounded-lg bg-[var(--mb-muted-surface)]">
              {item.allTab ? (
                <span className="flex h-full w-full items-center justify-center text-[var(--mb-primary)]">
                  <LayoutGrid className="h-7 w-7" strokeWidth={1.75} />
                </span>
              ) : useIcon ? (
                <CategoryRailIcon iconKey={item.iconKey} />
              ) : item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-2xl opacity-40">
                  {item.mark}
                </span>
              )}
              {item.showStar ? (
                <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--mb-primary)] text-[var(--mb-primary-fg)] shadow-sm">
                  <Star className="h-3 w-3 fill-current" strokeWidth={0} />
                </span>
              ) : null}
            </span>
            <span data-mb-rail-label="" className="mt-1 line-clamp-2 w-full px-0.5 text-[15px] font-bold leading-snug text-[var(--mb-fg)]">
              {item.allTab ? t.all : item.showStar ? t.popular : <MenuCategoryName name={item.label} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function CategoryRailIcon({ iconKey }: { iconKey: string }) {
  const Icon = menuCategoryIcon(iconKey);
  return (
    <span className="flex h-full w-full items-center justify-center text-[var(--mb-primary)]">
      <Icon className="h-8 w-8" strokeWidth={1.75} />
    </span>
  );
}
