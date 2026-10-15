import { NextResponse } from "next/server";

import { PRODUCT_IMAGES_PUBLIC_BASE_URL } from "@/lib/config";

type RouteContext = {
  params: Promise<{ code: string; file: string }>;
};

/** Eski MENU_ASSET_PREFIX (/menu/menu-assets) ile üretilen tema görsel URL'leri → CDN. */
export async function GET(_request: Request, context: RouteContext) {
  const { code, file } = await context.params;
  const trimmedCode = code.trim();
  const trimmedFile = file.trim().replace(/^\/+/, "");
  if (!trimmedCode || !trimmedFile || trimmedFile.includes("..")) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const base = PRODUCT_IMAGES_PUBLIC_BASE_URL.replace(/\/$/, "");
  const target = `${base}/themes/${encodeURIComponent(trimmedCode)}/v1/${encodeURIComponent(trimmedFile)}`;
  return NextResponse.redirect(target, 307);
}
