"use client";

import { createContext, useCallback, useContext, useMemo } from "react";

import type { MenuProductApiItem } from "@/lib/api";

export type MenuProductFeedValue = {
  products: MenuProductApiItem[];
  hasNext: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => Promise<void>;
};

export const MenuProductFeedContext = createContext<MenuProductFeedValue | null>(null);

export function useMenuProductFeedState({
  initialProducts,
}: {
  initialProducts: MenuProductApiItem[];
}): MenuProductFeedValue {
  const fetchNextPage = useCallback(async () => undefined, []);

  return useMemo<MenuProductFeedValue>(
    () => ({
      products: initialProducts,
      hasNext: false,
      isFetchingNextPage: false,
      fetchNextPage,
    }),
    [fetchNextPage, initialProducts],
  );
}

export function useMenuProductFeed(): MenuProductFeedValue {
  const value = useContext(MenuProductFeedContext);
  if (!value) {
    return {
      products: [],
      hasNext: false,
      isFetchingNextPage: false,
      fetchNextPage: async () => undefined,
    };
  }
  return value;
}

export function usePublicMenuProducts() {
  return useMenuProductFeed();
}
