export const PUBLIC_MENU_CATALOG_VIEW = "menu";

export type PublicMenuContentQuery = {
  categoryId?: number;
  subCategoryId?: number;
  productId?: number;
  tableToken?: string;
};

export type PublicMenuNavKey =
  | "landing"
  | "menu"
  | "reviews"
  | "reservation"
  | "feedback"
  | "contact";

export type PublicMenuLandingPanel = Exclude<PublicMenuNavKey, "menu">;

export function publicMenuPath(identifier: number | string) {
  return `/menu/${identifier}`;
}

export function publicMenuContentPath(identifier: number | string) {
  return `/menu/${identifier}/content`;
}

export function publicMenuReviewsPath(identifier: number | string) {
  return `/menu/${identifier}/yorumlar`;
}

export function publicMenuReservationPath(identifier: number | string) {
  return `/menu/${identifier}/rezervasyon`;
}

export function publicMenuContactPath(identifier: number | string) {
  return `/menu/${identifier}/iletisim`;
}

export function publicMenuFeedbackPath(identifier: number | string) {
  return `/menu/${identifier}/geri-bildirim`;
}

export function firstSearchParam(
  value: string | string[] | undefined,
): string | undefined {
  const raw =
    typeof value === "string"
      ? value.trim()
      : Array.isArray(value)
        ? value[0]?.trim()
        : undefined;
  return raw || undefined;
}

function withQuery(path: string, params: URLSearchParams): string {
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
}

function catalogSearchParams(query: PublicMenuContentQuery = {}): URLSearchParams {
  const params = new URLSearchParams();
  if (query.tableToken) params.set("t", query.tableToken);
  if (query.productId != null) params.set("productId", String(query.productId));
  if (query.categoryId != null) params.set("categoryId", String(query.categoryId));
  if (query.subCategoryId != null) params.set("subCategoryId", String(query.subCategoryId));
  return params;
}

export function buildPublicMenuContentPath(
  identifier: number | string,
  query: PublicMenuContentQuery = {},
): string {
  return withQuery(publicMenuContentPath(identifier), catalogSearchParams(query));
}

export function buildPublicMenuCatalogPath(
  identifier: number | string,
  query: PublicMenuContentQuery = {},
): string {
  if (query.tableToken) {
    return buildPublicMenuContentPath(identifier, query);
  }
  const params = catalogSearchParams(query);
  params.set("view", PUBLIC_MENU_CATALOG_VIEW);
  return withQuery(publicMenuPath(identifier), params);
}

export function publicMenuActionHrefs(
  identifier: number | string,
  tableToken?: string,
): Record<Exclude<PublicMenuNavKey, "landing">, string> {
  return {
    menu: buildPublicMenuCatalogPath(identifier, { tableToken }),
    reviews: publicMenuReviewsPath(identifier),
    reservation: publicMenuReservationPath(identifier),
    feedback: publicMenuFeedbackPath(identifier),
    contact: publicMenuContactPath(identifier),
  };
}

type SearchReader = {
  get(name: string): string | null;
};

export function isPublicMenuCatalogSurface(
  pathname: string,
  searchParams: SearchReader,
): boolean {
  if (pathname.endsWith("/content")) return true;
  if (searchParams.get("view") === PUBLIC_MENU_CATALOG_VIEW) return true;
  if (searchParams.get("productId")) return true;
  if (searchParams.get("categoryId")) return true;
  if (searchParams.get("t")) return true;
  return false;
}

export function publicMenuNavKeyFromPath(
  pathname: string,
  searchParams: SearchReader,
): PublicMenuNavKey {
  if (pathname.endsWith("/yorumlar")) return "reviews";
  if (pathname.endsWith("/rezervasyon")) return "reservation";
  if (pathname.endsWith("/iletisim")) return "contact";
  if (pathname.endsWith("/geri-bildirim")) return "feedback";
  if (isPublicMenuCatalogSurface(pathname, searchParams)) return "menu";
  return "landing";
}
