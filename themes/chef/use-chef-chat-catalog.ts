"use client";

import { useEffect, useMemo, useState } from "react";

import { getPublicMenuProductsRequest, type MenuProductApiItem } from "@/lib/api";
import { mapMenuProductToAgentCatalog, type AgentCatalogProduct } from "@/lib/chef/agent-catalog-product";
import { useMenuProductFeed } from "@/themes/shared/use-public-menu-products";

const MAX_PAGES = 8;
const PAGE_SIZE = 50;

function mergeMenuProducts(
  feed: MenuProductApiItem[],
  fetched: MenuProductApiItem[],
): MenuProductApiItem[] {
  const byId = new Map<number, MenuProductApiItem>();
  for (const product of [...feed, ...fetched]) {
    if (!Number.isInteger(product.productId) || product.productId <= 0) continue;
    byId.set(product.productId, product);
  }
  return [...byId.values()];
}

async function fetchAllPublicMenuProducts(publicId: string): Promise<MenuProductApiItem[]> {
  const merged: MenuProductApiItem[] = [];
  let page = 0;
  let hasNext = true;

  while (hasNext && page < MAX_PAGES) {
    const batch = await getPublicMenuProductsRequest(publicId, page, PAGE_SIZE);
    merged.push(...batch.content);
    hasNext = Boolean(batch.hasNext);
    page += 1;
  }

  return mergeMenuProducts([], merged);
}

export function useChefChatCatalog(open: boolean, publicId: string) {
  const { products: feedProducts } = useMenuProductFeed();
  const [fetchedProducts, setFetchedProducts] = useState<MenuProductApiItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !publicId.trim()) {
      return;
    }

    let cancelled = false;
    setLoading(true);
    setFetchError(null);

    void fetchAllPublicMenuProducts(publicId)
      .then((products) => {
        if (!cancelled) setFetchedProducts(products);
      })
      .catch(() => {
        if (!cancelled) {
          setFetchError("Menü ürünleri yüklenemedi");
          setFetchedProducts([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, publicId]);

  const menuProducts = useMemo(
    () => mergeMenuProducts(feedProducts, fetchedProducts),
    [feedProducts, fetchedProducts],
  );

  const agentCatalog = useMemo<AgentCatalogProduct[]>(
    () => menuProducts.map(mapMenuProductToAgentCatalog),
    [menuProducts],
  );

  const error =
    open && !loading && menuProducts.length === 0
      ? fetchError || "Menü ürünleri bulunamadı"
      : null;

  return {
    menuProducts,
    agentCatalog,
    loading: open && loading && menuProducts.length === 0,
    error,
    ready: open && menuProducts.length > 0,
  };
}
