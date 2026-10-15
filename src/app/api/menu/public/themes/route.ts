import { NextResponse } from "next/server";

import { publicMenuCachedJson, readPublicMenuUpstreamJson } from "@/lib/public-menu-server-cache";

export async function GET() {
  try {
    const { upstream, data } = await readPublicMenuUpstreamJson("/menu/public/themes");
    return publicMenuCachedJson(data, upstream.status);
  } catch (error) {
    return NextResponse.json({ message: "Sunucu hatası", detail: String(error) }, { status: 500 });
  }
}
