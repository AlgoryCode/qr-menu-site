"use client";

import { useMemo } from "react";

import type { MainCategoryApiItem, MenuProductApiItem } from "@/lib/api";

import type { PublicMenuCategoryStat } from "./types";

function productInCategory(product: MenuProductApiItem, category: MainCategoryApiItem): boolean {
  if (product.available === false) return false;
  if (product.mainCategoryId === category.id) return true;
  return category.subs.some((sub) => sub.id === product.subCategoryId);
}

export function categoryStatsFromCatalog(
  categories: MainCategoryApiItem[],
  products: MenuProductApiItem[],
): Map<number, PublicMenuCategoryStat> {
  const stats = new Map<number, PublicMenuCategoryStat>();
  for (const category of categories) {
    const inCategory = products.filter((product) => productInCategory(product, category));
    stats.set(category.id, {
      productCount: inCategory.length,
      coverImageUrl: category.imageUrl ?? inCategory.find((product) => product.imageUrl)?.imageUrl ?? null,
    });
  }
  return stats;
}

export function usePublicMenuCategoryStats(
  _publicId: string,
  categories: MainCategoryApiItem[],
  products: MenuProductApiItem[],
): Map<number, PublicMenuCategoryStat> {
  return useMemo(() => categoryStatsFromCatalog(categories, products), [categories, products]);
}

export function usePublicMenuCategoryStat(
  _publicId: string,
  mainCategoryId: number,
  stats: Map<number, PublicMenuCategoryStat>,
): PublicMenuCategoryStat {
  return stats.get(mainCategoryId) ?? { productCount: 0, coverImageUrl: null };
}
