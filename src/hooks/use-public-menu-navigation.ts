"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { MenuLandingAction } from "@/components/menu-templates/shared/menu-landing";
import {
  isPublicMenuCatalogSurface,
  publicMenuActionHrefs,
  publicMenuNavKeyFromPath,
  publicMenuPath,
  type PublicMenuNavKey,
} from "@/lib/public-menu-paths";

export function useIsPublicMenuCatalog() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return isPublicMenuCatalogSurface(pathname, searchParams);
}

function scrollOrPush(href: string, alreadyThere: boolean, router: { push: (url: string) => void }) {
  if (alreadyThere) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  router.push(href);
}

export function usePublicMenuNavigation(identifier: number | string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tableToken = searchParams.get("t")?.trim() || undefined;
  const hrefs = useMemo(
    () => publicMenuActionHrefs(identifier, tableToken),
    [identifier, tableToken],
  );
  const hubPath = publicMenuPath(identifier);
  const active = useMemo(
    (): PublicMenuNavKey => publicMenuNavKeyFromPath(pathname, searchParams),
    [pathname, searchParams],
  );

  const go = useCallback(
    (key: "landing" | MenuLandingAction) => {
      if (tableToken && (key === "landing" || key === "menu")) {
        scrollOrPush(hrefs.menu, active === "menu", router);
        return;
      }
      const next = key === "landing" ? hubPath : hrefs[key];
      scrollOrPush(next, active === key, router);
    },
    [active, hrefs, hubPath, router, tableToken],
  );

  return { active, go, isContentRoute: active === "menu", landingPanel: active };
}
