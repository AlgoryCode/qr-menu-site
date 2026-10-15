"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

import type { MenuProductApiItem, PublicMenuCampaign } from "@/lib/api";
import type { ActiveCampaign } from "@/lib/public-campaign-api";

const CampaignProductIdsContext = createContext<Set<number>>(new Set());
const ActiveCampaignsContext = createContext<ActiveCampaign[]>([]);
const ChefRecommendationsContext = createContext<MenuProductApiItem[]>([]);
const PopularProductsContext = createContext<MenuProductApiItem[]>([]);

type CampaignProductIdsProviderProps = {
  campaigns?: PublicMenuCampaign[];
  chefRecommendations?: MenuProductApiItem[];
  popularProducts?: MenuProductApiItem[];
  children: ReactNode;
};

export function CampaignProductIdsProvider({
  campaigns = [],
  chefRecommendations = [],
  popularProducts = [],
  children,
}: CampaignProductIdsProviderProps) {
  const idSet = useMemo(() => {
    const ids = new Set<number>();
    for (const campaign of campaigns) {
      for (const productId of campaign.targetProductIds ?? []) {
        ids.add(productId);
      }
    }
    return ids;
  }, [campaigns]);

  return (
    <ActiveCampaignsContext.Provider value={campaigns}>
      <CampaignProductIdsContext.Provider value={idSet}>
        <ChefRecommendationsContext.Provider value={chefRecommendations}>
          <PopularProductsContext.Provider value={popularProducts}>
            {children}
          </PopularProductsContext.Provider>
        </ChefRecommendationsContext.Provider>
      </CampaignProductIdsContext.Provider>
    </ActiveCampaignsContext.Provider>
  );
}

export function useCampaignProductIds(): Set<number> {
  return useContext(CampaignProductIdsContext);
}

export function useIsCampaignProduct(productId: number): boolean {
  const ids = useCampaignProductIds();
  return ids.has(productId);
}

export function useActiveCampaigns(): ActiveCampaign[] {
  return useContext(ActiveCampaignsContext);
}

export function useChefRecommendations(): MenuProductApiItem[] {
  return useContext(ChefRecommendationsContext);
}

export function usePopularProducts(): MenuProductApiItem[] {
  return useContext(PopularProductsContext);
}
