"use client";

import type { ReactNode } from "react";

import type { MenuProductApiItem } from "@/lib/api";

import {
  MenuProductFeedContext,
  useMenuProductFeedState,
} from "./use-public-menu-products";

type MenuProductFeedProps = {
  initialProducts: MenuProductApiItem[];
  children: ReactNode;
};

export function MenuProductFeed({
  initialProducts,
  children,
}: MenuProductFeedProps) {
  const value = useMenuProductFeedState({ initialProducts });

  return (
    <MenuProductFeedContext.Provider value={value}>{children}</MenuProductFeedContext.Provider>
  );
}
