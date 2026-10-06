const LEGACY_MAIN_CATEGORY_ID_OFFSET = 1_000_000;

export type MenuUrlQuery = {
  categoryId?: number;
  subCategoryId?: number;
  productId?: number;
  tableToken?: string;
};

function firstQueryValue(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : undefined;
}

function positiveQueryId(value: string | undefined) {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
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

export type PublicMenuLandingPanel = "landing" | "reservation" | "feedback" | "contact";

export function menuPath(publicId: number | string) {
  return `/menu/${publicId}`;
}

export function menuUrl(publicId: number | string, query: MenuUrlQuery = {}) {
  const params = new URLSearchParams();
  if (query.tableToken) params.set("t", query.tableToken);
  if (query.productId != null) params.set("productId", String(query.productId));
  if (query.categoryId != null) params.set("main", String(query.categoryId));
  if (query.subCategoryId != null) params.set("sub", String(query.subCategoryId));
  const qs = params.toString();
  const path = menuPath(publicId);
  return qs ? `${path}?${qs}` : path;
}
