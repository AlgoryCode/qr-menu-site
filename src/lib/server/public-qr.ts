import { API_BASE_URL } from "@/lib/config";

export type PublicQr = {
  type: "link" | "mail" | "contact" | "text" | "location" | "wifi";
  name: string;
  content: string;
  details: Record<string, unknown>;
};

export type PublicQrResult = { status: "ok"; qr: PublicQr } | { status: "missing" } | { status: "error" };

export async function fetchPublicQr(code: string, track: boolean): Promise<PublicQrResult> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/v1/qr/public/${encodeURIComponent(code)}?track=${track}`,
      { cache: "no-store", signal: AbortSignal.timeout(10_000) },
    );
    if (response.status === 404) return { status: "missing" };
    if (!response.ok) return { status: "error" };
    return { status: "ok", qr: (await response.json()) as PublicQr };
  } catch {
    return { status: "error" };
  }
}
