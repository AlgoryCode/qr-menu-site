import { NextResponse } from "next/server";

import { publicMenuCachedJson, readPublicMenuUpstreamJson } from "@/lib/public-menu-server-cache";

type RouteContext = { params: Promise<{ code: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { code } = await context.params;
    const trimmed = code?.trim() ?? "";
    if (!trimmed || trimmed.includes("/")) {
      return NextResponse.json({ message: "Tema bulunamadı" }, { status: 404 });
    }

    const { upstream, data } = await readPublicMenuUpstreamJson(
      `/menu/public/themes/${encodeURIComponent(trimmed)}/assets`,
    );
    return publicMenuCachedJson(data, upstream.status);
  } catch (error) {
    return NextResponse.json({ message: "Sunucu hatası", detail: String(error) }, { status: 500 });
  }
}
