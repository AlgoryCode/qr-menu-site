import type { MenuProductApiItem } from "@/lib/api";

import { fetchPublicMenuProducts } from "./fetch-public-menu-products-server";

/** Agent için her zaman mümkünse sunucudan tam katalog (qr-api). */
export async function resolveMenuProductsForChefSearch(
  publicId: string,
  clientMenuProducts?: MenuProductApiItem[],
): Promise<MenuProductApiItem[]> {
  try {
    const fromServer = await fetchPublicMenuProducts(publicId);
    if (fromServer.length > 0) return fromServer;
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "chef_catalog_fetch_failed",
        publicId,
        error: error instanceof Error ? error.message : String(error),
      }),
    );
  }

  if (clientMenuProducts && clientMenuProducts.length > 0) {
    return clientMenuProducts;
  }

  return [];
}
