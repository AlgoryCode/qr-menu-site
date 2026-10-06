"use client";

import { useCallback, useEffect, useMemo, type ReactNode } from "react";

import type { MainCategoryApiItem, MenuProductApiItem } from "@/lib/api";
import {
  collectMenuContentTexts,
  localizeCategories,
  localizeProducts,
} from "@/lib/menu-content-i18n";
import { useGoogleTranslateOptional } from "@/components/google-translate-provider";

import { MenuCategoryFeedContext, type MenuCategoryFeedValue } from "./MenuCategoryFeed";
import {
  MenuProductFeedContext,
  type MenuProductFeedValue,
} from "./use-public-menu-products";

const EMPTY_DICT: Record<string, string> = {};
const noop = async () => undefined;

export type PublicMenuDataProviderProps = {
  initialCategories: MainCategoryApiItem[];
  initialProducts: MenuProductApiItem[];
  children: ReactNode;
};

export function PublicMenuDataProvider({
  initialCategories,
  initialProducts,
  children,
}: PublicMenuDataProviderProps) {
  const i18n = useGoogleTranslateOptional();
  const ensureTranslations = i18n?.ensureTranslations;
  const translate = i18n?.translate;
  const dict = i18n?.dict ?? EMPTY_DICT;
  const contentTexts = useMemo(
    () => collectMenuContentTexts(initialProducts, initialCategories),
    [initialCategories, initialProducts],
  );

  useEffect(() => {
    void ensureTranslations?.(contentTexts);
  }, [contentTexts, ensureTranslations]);

  const localizedCategories = useMemo(
    () => localizeCategories(initialCategories, dict, translate),
    [dict, initialCategories, translate],
  );

  const localizedProducts = useMemo(
    () => localizeProducts(initialProducts, dict, translate),
    [dict, initialProducts, translate],
  );

  const fetchNextPage = useCallback(noop, []);

  const categoryFeedValue = useMemo<MenuCategoryFeedValue>(
    () => ({
      categories: localizedCategories,
      hasNext: false,
      isFetchingNextPage: false,
      fetchNextPage,
    }),
    [fetchNextPage, localizedCategories],
  );

  const productFeedValue = useMemo<MenuProductFeedValue>(
    () => ({
      products: localizedProducts,
      hasNext: false,
      isFetchingNextPage: false,
      fetchNextPage,
    }),
    [fetchNextPage, localizedProducts],
  );

  return (
    <MenuCategoryFeedContext.Provider value={categoryFeedValue}>
      <MenuProductFeedContext.Provider value={productFeedValue}>
        {children}
      </MenuProductFeedContext.Provider>
    </MenuCategoryFeedContext.Provider>
  );
}
