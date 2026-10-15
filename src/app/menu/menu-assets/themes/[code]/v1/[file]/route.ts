import { NextResponse } from "next/server";

import { resolveMenuThemeMediaUrl } from "@/lib/seaweed/theme-assets";

type RouteContext = {
  params: Promise<{ code: string; file: string }>;
};

/** Eski MENU_ASSET_PREFIX (/menu/menu-assets) URL'leri → güncel `public/themes` yolu. */
export async function GET(_request: Request, context: RouteContext) {
  const { code, file } = await context.params;
  const trimmedCode = code.trim();
  const trimmedFile = file.trim().replace(/^\/+/, "");
  if (!trimmedCode || !trimmedFile || trimmedFile.includes("..")) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const target = resolveMenuThemeMediaUrl({ themeCode: trimmedCode, fileName: trimmedFile });
  return NextResponse.redirect(target, 307);
}
