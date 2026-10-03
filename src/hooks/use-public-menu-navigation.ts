"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  publicMenuActionHrefs,
  publicMenuNavKeyFromPath,
  type PublicMenuNavKey,
} from "@/lib/public-menu-paths";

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
  const active = useMemo<PublicMenuNavKey>(
    () => publicMenuNavKeyFromPath(pathname),
    [pathname],
  );

  const go = useCallback(
    (key: PublicMenuNavKey) => {
      const next = hrefs[key];
      scrollOrPush(next, active === key, router);
    },
    [active, hrefs, router],
  );

  return { active, go };
}
