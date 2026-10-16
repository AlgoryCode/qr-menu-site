const LEGACY_MAIN_CATEGORY_ID_OFFSET = 1_000_000;

export type PublicMenuQuery = {
  categoryId?: number;
  subCategoryId?: number;
  productId?: number;
  tableToken?: string;
};

/** @deprecated Use PublicMenuQuery */
export type MenuUrlQuery = PublicMenuQuery;

export type PublicMenuNavKey =
  | "menu"
  | "reviews"
  | "reservation"
  | "feedback"
  | "contact";

export type PublicMenuLandingPanel = Exclude<PublicMenuNavKey, "menu">;

const LEGACY_MENU_PREFIX = "/menu/";

export function publicMenuHubPath(identifier: number | string) {
  return `/${identifier}`;
}

export function publicMenuPath(identifier: number | string) {
  return `/${identifier}/menu`;
}

/** @deprecated Use publicMenuPath */
export const menuPath = publicMenuPath;

export function publicMenuReviewsPath(identifier: number | string) {
  return `/${identifier}/menu/yorumlar`;
}

export function publicMenuReservationPath(identifier: number | string) {
  return `/${identifier}/menu/rezervasyon`;
}

export function publicMenuContactPath(identifier: number | string) {
  return `/${identifier}/menu/iletisim`;
}

export function publicMenuFeedbackPath(identifier: number | string) {
  return `/${identifier}/menu/geri-bildirim`;
}

/** Maps legacy `/menu/:id/...` paths to `/:id/menu/...`. */
export function normalizeLegacyPublicMenuPath(pathname: string): string {
  const trimmed = pathname.replace(/\/$/, "") || "/";
  if (!trimmed.startsWith(LEGACY_MENU_PREFIX)) {
    return trimmed;
  }
  const rest = trimmed.slice(LEGACY_MENU_PREFIX.length);
  if (!rest) return trimmed;
  const slash = rest.indexOf("/");
  const publicId = slash === -1 ? rest : rest.slice(0, slash);
  const suffix = slash === -1 ? "" : rest.slice(slash);
  if (!publicId) return trimmed;
  if (suffix === "/content") {
    return publicMenuPath(publicId);
  }
  return `${publicMenuPath(publicId)}${suffix}`;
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

function firstQueryValue(value: string | string[] | undefined) {
  return firstSearchParam(value);
}

function positiveQueryId(value: string | undefined) {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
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

export function menuUrl(publicId: number | string, query: PublicMenuQuery = {}) {
  const params = new URLSearchParams();
  if (query.tableToken) params.set("t", query.tableToken);
  if (query.productId != null) params.set("productId", String(query.productId));
  if (query.categoryId != null) params.set("main", String(query.categoryId));
  if (query.subCategoryId != null) params.set("sub", String(query.subCategoryId));
  return withQuery(publicMenuPath(publicId), params);
}

export function legacyCategoryQueryPath(
  publicId: string,
  query: Record<string, string | string[] | undefined>,
) {
  const legacyCategory = firstQueryValue(query.categoryId);
  const legacySub = firstQueryValue(query.subCategoryId);
  if (legacyCategory == null && legacySub == null) return null;

  const parsedCategory = positiveQueryId(legacyCategory);
  const parsedSub = positiveQueryId(legacySub);
  const prefixedMain =
    parsedCategory != null && parsedCategory >= LEGACY_MAIN_CATEGORY_ID_OFFSET
      ? parsedCategory - LEGACY_MAIN_CATEGORY_ID_OFFSET
      : null;
  const bareCategory =
    parsedCategory != null && parsedCategory < LEGACY_MAIN_CATEGORY_ID_OFFSET ? parsedCategory : null;
  const main = positiveQueryId(firstQueryValue(query.main)) ?? prefixedMain;
  const sub =
    positiveQueryId(firstQueryValue(query.sub)) ??
    parsedSub ??
    (prefixedMain == null ? bareCategory : null);

  return menuUrl(publicId, {
    tableToken: firstQueryValue(query.t),
    productId: positiveQueryId(firstQueryValue(query.productId)) ?? undefined,
    categoryId: main ?? undefined,
    subCategoryId: sub ?? undefined,
  });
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

export function publicMenuNavKeyFromPath(pathname: string): PublicMenuNavKey {
  if (pathname.endsWith("/yorumlar")) return "reviews";
  if (pathname.endsWith("/rezervasyon")) return "reservation";
  if (pathname.endsWith("/iletisim")) return "contact";
  if (pathname.endsWith("/geri-bildirim")) return "feedback";
  return "menu";
}
