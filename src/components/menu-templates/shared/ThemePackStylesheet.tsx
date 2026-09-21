"use client";

import { useEffect } from "react";

import { themeStylesheetUrl } from "@/lib/theme-pack";

const ATTR = "data-theme-pack";

export function ThemePackStylesheet({ themeId }: { themeId: string }) {
  useEffect(() => {
    const href = themeStylesheetUrl(themeId);
    const existing = document.head.querySelector<HTMLLinkElement>(`link[${ATTR}="${themeId}"]`);
    if (existing) {
      existing.href = href;
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.setAttribute(ATTR, themeId);
    document.head.appendChild(link);
  }, [themeId]);
  return null;
}
