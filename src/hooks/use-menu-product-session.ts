"use client";

import { useEffect } from "react";

import { ensureMenuProductSession } from "@/lib/chef/menu-product-session";

export function useMenuProductSession(
  publicId: string,
  totalElements: number,
  enabled: boolean,
): void {
  useEffect(() => {
    if (!enabled || publicId.length === 0) return;
    void ensureMenuProductSession(publicId, totalElements);
  }, [enabled, publicId, totalElements]);
}
