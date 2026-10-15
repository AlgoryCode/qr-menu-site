"use client";

import { useEffect, useRef, useState } from "react";

import { getPublicProductRequest, type MenuProductApiItem } from "@/lib/api";

import { useLocalizedMenuProduct } from "./use-localized-menu-product";
import type { PublicMenuUrlViewBase } from "./use-public-menu-url-state";

type UsePublicMenuDeepLinkProductArgs = {
  publicId: string;
  view: PublicMenuUrlViewBase;
  products: MenuProductApiItem[];
  pinnedProduct: MenuProductApiItem | null;
  setPinnedProduct: (product: MenuProductApiItem | null) => void;
};

function mergeProductDetail(
  snapshot: MenuProductApiItem | null,
  detail: MenuProductApiItem,
): MenuProductApiItem {
  if (!snapshot) return detail;
  return {
    ...snapshot,
    ...detail,
    productId: detail.productId,
  };
}

export function usePublicMenuDeepLinkProduct({
  publicId,
  view,
  products,
  setPinnedProduct,
}: UsePublicMenuDeepLinkProductArgs) {
  const [loading, setLoading] = useState(false);
  const [fetchedProduct, setFetchedProduct] = useState<MenuProductApiItem | null>(null);
  const localizedProduct = useLocalizedMenuProduct(fetchedProduct);
  const productsRef = useRef(products);
  const productId = view.type === "product" ? view.productId : null;

  productsRef.current = products;

  useEffect(() => {
    if (productId == null || !publicId) {
      setFetchedProduct(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setFetchedProduct(null);
    setLoading(true);

    getPublicProductRequest(publicId, productId)
      .then((detail) => {
        if (cancelled) return;
        const snapshot =
          productsRef.current.find((entry) => entry.productId === detail.productId) ?? null;
        setFetchedProduct(mergeProductDetail(snapshot, detail));
      })
      .catch(() => {
        if (cancelled) return;
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [publicId, productId]);

  useEffect(() => {
    if (productId == null || !localizedProduct) return;
    if (localizedProduct.productId !== productId) return;
    setPinnedProduct(localizedProduct);
  }, [localizedProduct, productId, setPinnedProduct]);

  return { loadingDeepLinkProduct: loading, detailProduct: localizedProduct };
}
