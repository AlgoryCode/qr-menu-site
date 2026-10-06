"use client";

import { useMemo } from "react";

import { mapMenuProductToAgentCatalog, type AgentCatalogProduct } from "@/lib/chef/agent-catalog-product";
import { useMenuProductFeed } from "@/components/menu-templates/shared/use-public-menu-products";

export function useChefChatCatalog(open: boolean) {
  const { products } = useMenuProductFeed();
  const menuProducts = open ? products : [];

  const agentCatalog = useMemo<AgentCatalogProduct[]>(
    () => menuProducts.map(mapMenuProductToAgentCatalog),
    [menuProducts],
  );

  return {
    menuProducts,
    agentCatalog,
    loading: false,
    error: open && menuProducts.length === 0 ? "Menü ürünleri bulunamadı" : null,
    ready: open && menuProducts.length > 0,
  };
}
