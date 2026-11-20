import { NextResponse } from "next/server";

import { API_BASE_URL } from "@/lib/config";
import { isValidDeviceToken } from "@/lib/device-public";
import { trustedForwardedForHeader } from "@/lib/server/client-headers";

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * Forwards the public device QR calls to the backend public menu prefix
 * (same base and prefix as the other /menu/public proxies), never cached.
 */
export async function proxyDevicePublic(
  request: Request,
  token: string,
  suffix: "" | "/extension-request",
): Promise<NextResponse> {
  if (!isValidDeviceToken(token)) {
    return NextResponse.json({ message: "Cihaz bulunamadı" }, { status: 404, headers: NO_STORE });
  }

  const init: RequestInit = {
    method: request.method,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(request.method === "POST" ? { "Content-Type": "application/json" } : {}),
      ...trustedForwardedForHeader(request),
    },
    signal: AbortSignal.timeout(15_000),
  };

  if (request.method === "POST") {
    const text = await request.text();
    if (text) {
      try {
        JSON.parse(text);
      } catch {
        return NextResponse.json({ message: "Geçersiz JSON" }, { status: 400, headers: NO_STORE });
      }
    }
    init.body = text || "{}";
  }

  try {
    const upstream = await fetch(
      `${API_BASE_URL}/menu/public/devices/${encodeURIComponent(token)}${suffix}`,
      init,
    );
    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data ?? {}, { status: upstream.status, headers: NO_STORE });
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    return NextResponse.json(
      { message: timedOut ? "Gateway timeout" : "Sunucu hatası" },
      { status: timedOut ? 504 : 502, headers: NO_STORE },
    );
  }
}
