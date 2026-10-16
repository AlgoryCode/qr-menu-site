import { MENU_APP_ORIGIN } from "@/lib/config";
import { menuPath, normalizeLegacyPublicMenuPath } from "@/lib/public-menu-paths";

function menuLink(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${MENU_APP_ORIGIN}${normalized}`;
}

function pathOf(url: string) {
  const match = url.match(/^([^?#]*)(.*)$/);
  let pathname = (match?.[1] ?? url).replace(/\/$/, "");
  const suffix = match?.[2] ?? "";
  if (pathname.endsWith("/content")) pathname = pathname.slice(0, -"/content".length);
  pathname = normalizeLegacyPublicMenuPath(pathname);
  if (/^\/[^/]+$/.test(pathname)) {
    pathname = `${pathname}/menu`;
  }
  return `${pathname}${suffix}`;
}

export function menuHref(input: { publicUrl?: string | null; publicId?: string | null }) {
  const publicId = input.publicId?.trim();
  if (publicId) return menuLink(menuPath(publicId));

  const raw = input.publicUrl?.trim();
  if (!raw) return "";

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      return menuLink(pathOf(`${parsed.pathname}${parsed.search}`));
    } catch {
      return menuLink(pathOf(raw));
    }
  }

  return menuLink(pathOf(raw.startsWith("/") ? raw : `/${raw}`));
}
