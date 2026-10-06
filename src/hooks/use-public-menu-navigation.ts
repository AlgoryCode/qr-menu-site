"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { menuPath, menuUrl } from "@/lib/public-menu-paths";

export function useMenuNav(publicId: number | string) {
  const router = useRouter();
  const pathname = usePathname();
  const tableToken = useSearchParams().get("t")?.trim() || undefined;
  const path = menuPath(publicId);
  const href = menuUrl(publicId, { tableToken });
  const onMenu = pathname === path;

  const goHome = useCallback(() => {
    if (pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    router.push(href);
  }, [href, path, pathname, router]);

  return { onMenu, goHome, href };
}
