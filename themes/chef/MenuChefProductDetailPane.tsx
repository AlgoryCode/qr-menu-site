"use client";

import { Loader2, Plus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import type { ChefProductItem } from "@/lib/chef/chef-product-item";
import { chefCrossSellMaxItems, isChefCrossSellEnabled } from "@/lib/chef/chef-funnel-flags";
import { mapMenuProductToChefItem } from "@/lib/chef/map-menu-product-to-chef-item";
import { pickCrossSellProducts } from "@/lib/chef/pick-cross-sell-products";
import { getPublicProductRequest } from "@/lib/api";

import { chefItemToMenuProduct, useMenuLocaleOptional, useOrderingOptional, usePublicMenuTheme } from "@/themes/shared";
import { useMenuPriceDisplay } from "@/themes/shared/menu-currency";

import { useChefChatAnalyticsOptional } from "./ChefChatAnalyticsContext";
import { useChefChatCatalogProducts } from "./ChefChatCatalogContext";
import { useChefProductGalleryOptional } from "./ChefProductGallery";
import { MenuChefCrossSellStrip } from "./MenuChefCrossSellStrip";

type MenuChefProductDetailPaneProps = {
  item: ChefProductItem;
};

export function MenuChefProductDetailPane({ item }: MenuChefProductDetailPaneProps) {
  const ordering = useOrderingOptional();
  const locale = useMenuLocaleOptional();
  const theme = usePublicMenuTheme();
  const petekTheme = theme.id === "petek-waffle" || theme.id === "vens-coffee";
  const catalog = useChefChatCatalogProducts();
  const analytics = useChefChatAnalyticsOptional();
  const gallery = useChefProductGalleryOptional();
  const [detailItem, setDetailItem] = useState<ChefProductItem | null>(null);
  const [addBusy, setAddBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [crossSellItems, setCrossSellItems] = useState<ChefProductItem[]>([]);
  const addLabel = locale?.t.addToCart ?? "Sepete Ekle";
  const shown = useMemo(() => {
    if (!detailItem || detailItem.productId !== item.productId) return item;
    return {
      ...item,
      ...detailItem,
      description: detailItem.description || item.description,
      imageUrl: detailItem.imageUrl || item.imageUrl,
      allergens: detailItem.allergens?.length ? detailItem.allergens : item.allergens,
      nutrition: detailItem.nutrition ?? item.nutrition,
      optionGroups: detailItem.optionGroups?.length ? detailItem.optionGroups : item.optionGroups,
    };
  }, [detailItem, item]);
  const priceLabel = useMenuPriceDisplay(shown.price ?? undefined, shown.currency || "TRY");

  useEffect(() => {
    const publicId = ordering?.publicId;
    if (!publicId) return;
    let cancelled = false;
    setDetailItem(null);
    void getPublicProductRequest(publicId, item.productId)
      .then((product) => {
        if (cancelled) return;
        setDetailItem(mapMenuProductToChefItem(product));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [item.productId, ordering?.publicId]);

  const cartProductIds = useMemo(
    () => ordering?.localItems.map((line) => line.productId) ?? [],
    [ordering?.localItems],
  );

  const handleAdd = async () => {
    if (!ordering || shown.available === false) return;
    setAddBusy(true);
    setError(null);
    try {
      const catalogProduct = catalog.find((entry) => entry.productId === shown.productId);
      const sourceProduct = shown.optionGroups?.length
        ? chefItemToMenuProduct(shown)
        : catalogProduct ?? chefItemToMenuProduct(shown);
      const failure = await ordering.beginAddProduct(sourceProduct, 1, {
        openCart: false,
        deferOptions: true,
      });
      if (failure) {
        setError(failure);
        return;
      }
      analytics?.trackProductAdd(shown.productId, "gallery");

      if (isChefCrossSellEnabled() && catalog.length > 0) {
        const suggestions = pickCrossSellProducts({
          anchorProductId: shown.productId,
          catalog,
          cartProductIds: [...cartProductIds, shown.productId],
          maxItems: chefCrossSellMaxItems(),
        });
        setCrossSellItems(suggestions);
        if (suggestions.length > 0) {
          analytics?.markCrossSellInteraction();
          analytics?.trackCrossSellShown(
            shown.productId,
            suggestions.map((product) => product.productId),
          );
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sepete eklenemedi");
    } finally {
      setAddBusy(false);
    }
  };

  const handleCrossSellAdd = async (product: ChefProductItem) => {
    if (!ordering) return;
    setAddBusy(true);
    setError(null);
    try {
      const sourceProduct = catalog.find((entry) => entry.productId === product.productId) ?? chefItemToMenuProduct(product);
      const failure = await ordering.beginAddProduct(sourceProduct, 1, {
        openCart: false,
        deferOptions: true,
      });
      if (failure) {
        setError(failure);
        return;
      }
      analytics?.trackCrossSellAdd(product.productId);
      analytics?.markCrossSellInteraction();
      setCrossSellItems((prev) => prev.filter((entry) => entry.productId !== product.productId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sepete eklenemedi");
    } finally {
      setAddBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="aspect-[4/3] overflow-hidden rounded-[1rem] bg-[#e8ebe9]">
        {shown.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shown.imageUrl} alt={shown.name} className="h-full w-full object-cover" />
        ) : null}
      </div>
      <div className="space-y-2">
        <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#1c2824]">{shown.name}</h3>
        {priceLabel ? (
          <p className={petekTheme ? "text-[22px] font-semibold tabular-nums text-[#b4234a]" : "text-[15px] font-semibold tabular-nums text-[#2a3833]"}>
            {priceLabel}
          </p>
        ) : null}
        {shown.description ? (
          <p className="text-[14px] leading-relaxed text-[#4a5c56]">{shown.description}</p>
        ) : null}
        {shown.allergens && shown.allergens.length > 0 ? (
          <p className="text-[12.5px] leading-relaxed text-[#6a7a72]">
            <span className="font-medium text-[#3d4a45]">Alerjen:</span> {shown.allergens.join(", ")}
          </p>
        ) : null}
      </div>
      {ordering && shown.available !== false ? (
        petekTheme ? (
          <button
            type="button"
            disabled={addBusy || ordering.loading}
            onClick={() => void handleAdd()}
            className="petek-chef-add-button inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#d93f6b] text-white shadow-[0_6px_14px_rgba(217,63,107,0.38)] disabled:opacity-50"
            aria-label={addLabel}
          >
            {addBusy || ordering.loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Plus className="h-6 w-6" strokeWidth={2.6} />
            )}
          </button>
        ) : (
          <button
            type="button"
            disabled={addBusy || ordering.loading}
            onClick={() => void handleAdd()}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-[0.85rem] bg-[#1c2824] px-4 py-3 text-[14px] font-medium text-white disabled:opacity-50"
          >
            {addBusy || ordering.loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            {addLabel}
          </button>
        )
      ) : null}
      {crossSellItems.length > 0 ? (
        <MenuChefCrossSellStrip
          suggestions={crossSellItems}
          onSelectProduct={(product, index) => {
            analytics?.trackCrossSellClick(product.productId);
            gallery?.openGallery(crossSellItems, index);
          }}
          onAddProduct={(product) => void handleCrossSellAdd(product)}
        />
      ) : null}
      {error ? <p className="text-[12px] text-[#b42318]">{error}</p> : null}
    </div>
  );
}
