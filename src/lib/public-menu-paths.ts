export type PublicMenuQuery = {
  categoryId?: number;
  subCategoryId?: number;
  productId?: number;
  tableToken?: string;
};

export type PublicMenuNavKey =
  | "menu"
  | "reviews"
  | "reservation"
  | "feedback"
  | "contact";

export type PublicMenuLandingPanel = Exclude<PublicMenuNavKey, "menu">;

export function publicMenuPath(identifier: number | string) {
  return `/menu/${identifier}`;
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

function catalogSearchParams(query: PublicMenuQuery = {}): URLSearchParams {
  const params = new URLSearchParams();
  if (query.tableToken) params.set("t", query.tableToken);
  if (query.productId != null) params.set("productId", String(query.productId));
  if (query.categoryId != null) params.set("categoryId", String(query.categoryId));
  if (query.subCategoryId != null) params.set("subCategoryId", String(query.subCategoryId));
  return params;
}

export function buildPublicMenuCatalogPath(
  identifier: number | string,
  query: PublicMenuQuery = {},
): string {
  return withQuery(publicMenuPath(identifier), catalogSearchParams(query));
}

export function publicMenuActionHrefs(
  identifier: number | string,
  tableToken?: string,
): Record<PublicMenuNavKey, string> {
  return {
    menu: buildPublicMenuCatalogPath(identifier, { tableToken }),
    reviews: publicMenuReviewsPath(identifier),
    reservation: publicMenuReservationPath(identifier),
    feedback: publicMenuFeedbackPath(identifier),
    contact: publicMenuContactPath(identifier),
  };
}

export function publicMenuNavKeyFromPath(
  pathname: string,
): PublicMenuNavKey {
  if (pathname.endsWith("/yorumlar")) return "reviews";
  if (pathname.endsWith("/rezervasyon")) return "reservation";
  if (pathname.endsWith("/iletisim")) return "contact";
  if (pathname.endsWith("/geri-bildirim")) return "feedback";
  return "menu";
}
