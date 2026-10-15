import type { PublicMenuApiResponse } from "@/lib/api";
import { permanentRedirect } from "next/navigation";
import { menuUrl } from "@/lib/public-menu-paths";

const MENU_OWNER_PACKAGE_INACTIVE = "MENU_OWNER_PACKAGE_INACTIVE";

function appOrigin(): string {
  const fromEnv = process.env.APP_URL?.trim() || process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return `http://127.0.0.1:${process.env.PORT || 3000}`;
}

export type PublicMenuFetchResult =
  | { status: "ok"; data: PublicMenuApiResponse; publicId: string }
  | { status: "package_inactive" }
  | { status: "not_found" };

async function publicIdFromQr(qrId: string): Promise<string | null> {
  try {
    const response = await fetch(
      `${appOrigin()}/api/menu/public/legacy-qr/${encodeURIComponent(qrId)}/public-id`,
      { cache: "no-store" },
    );
    if (!response.ok) {
      return null;
    }
    const body = (await response.json()) as { publicId?: string };
    return body.publicId?.trim() || null;
  } catch {
    return null;
  }
}

export async function loadMenu(
  publicId: string,
  options?: { tableToken?: string },
): Promise<PublicMenuFetchResult> {
  const id = publicId.trim();
  if (!id) return { status: "not_found" };

  if (/^\d+$/.test(id)) {
    const resolved = await publicIdFromQr(id);
    if (!resolved) return { status: "not_found" };
    permanentRedirect(menuUrl(resolved, { tableToken: options?.tableToken }));
  }

  try {
    const response = await fetch(`${appOrigin()}/api/menu/public/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });

    if (response.status === 403) {
      const body = (await response.json().catch(() => ({}))) as { code?: string };
      if (body.code && body.code !== MENU_OWNER_PACKAGE_INACTIVE) return { status: "not_found" };
      return { status: "package_inactive" };
    }

    if (!response.ok) {
      return { status: "not_found" };
    }

    const data = (await response.json()) as PublicMenuApiResponse;
    return { status: "ok", data, publicId: data.menu?.publicId?.trim() || id };
  } catch {
    return { status: "not_found" };
  }
}
