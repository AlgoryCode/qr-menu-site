"use client";

import { useEffect } from "react";

import { ensureMenuProductSession } from "@/lib/chef/menu-product-session";

export function useMenuProductSession(
  publicId: string,
  totalElements: number,
): void {
  useEffect(() => {
    if (publicId.length === 0) return;
    void ensureMenuProductSession(publicId, totalElements);
  }, [publicId, totalElements]);
}
