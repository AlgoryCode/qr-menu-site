"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const TABLE_TOKEN_PARAM = "t";
const MAIN_PARAM = "main";
const SUB_PARAM = "sub";
const LEGACY_CATEGORY_PARAM = "categoryId";
const LEGACY_SUB_PARAM = "subCategoryId";
const PRODUCT_ID_PARAM = "productId";
const LEGACY_MAIN_CATEGORY_ID_OFFSET = 1_000_000;

const PRESERVED_PARAMS = new Set([TABLE_TOKEN_PARAM]);

export type PublicMenuUrlViewBase =
  | { type: "home" }
  | {
      type: "category";
      categoryId: number;
      mainCategoryId?: number | null;
      subCategoryId?: number | null;
    }
  | {
      type: "product";
      productId: number;
      categoryId: number | null;
      mainCategoryId?: number | null;
      subCategoryId?: number | null;
    };

type UrlSyncMode = "push" | "replace";

export type PublicMenuViewNavigation = {
  replaceView: (nextView: PublicMenuUrlViewBase) => void;
  goBack: () => void;
};

function parsePositiveInt(value: string | null): number | null {
  if (!value) return null;
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function readCategoryQuery(
  searchParams: URLSearchParams,
  supportsSubCategory: boolean,
): { categoryId: number | null; mainCategoryId: number | null; subCategoryId: number | null } {
  const hasMainOrSub = searchParams.has(MAIN_PARAM) || searchParams.has(SUB_PARAM);
  if (!hasMainOrSub) {
    const rawCategoryId = parsePositiveInt(searchParams.get(LEGACY_CATEGORY_PARAM));
    const legacySub = parsePositiveInt(searchParams.get(LEGACY_SUB_PARAM));
    const prefixedMain =
      rawCategoryId != null && rawCategoryId >= LEGACY_MAIN_CATEGORY_ID_OFFSET
        ? rawCategoryId - LEGACY_MAIN_CATEGORY_ID_OFFSET
        : null;
    if (prefixedMain != null) {
      return {
        categoryId: supportsSubCategory ? prefixedMain : (legacySub ?? prefixedMain),
        mainCategoryId: prefixedMain,
        subCategoryId: legacySub,
      };
    }
    return {
      categoryId: rawCategoryId,
      mainCategoryId: null,
      subCategoryId: supportsSubCategory ? legacySub : null,
    };
  }

  const mainId = parsePositiveInt(searchParams.get(MAIN_PARAM));
  const subId = parsePositiveInt(searchParams.get(SUB_PARAM));

  if (supportsSubCategory) {
    if (mainId != null) {
      return {
        categoryId: mainId,
        mainCategoryId: mainId,
        subCategoryId: subId,
      };
    }
    if (subId != null) {
      return { categoryId: subId, mainCategoryId: null, subCategoryId: subId };
    }
    return { categoryId: null, mainCategoryId: null, subCategoryId: null };
  }

  if (subId != null) {
    return { categoryId: subId, mainCategoryId: mainId, subCategoryId: subId };
  }
  if (mainId != null) {
    return {
      categoryId: mainId,
      mainCategoryId: mainId,
      subCategoryId: null,
    };
  }
  return { categoryId: null, mainCategoryId: null, subCategoryId: null };
}

function writeCategoryQuery(
  next: URLSearchParams,
  categoryId: number | null,
  mainCategoryId: number | null | undefined,
  subCategoryId: number | null | undefined,
) {
  let main = mainCategoryId ?? null;
  let sub = subCategoryId ?? null;

  if (categoryId != null && categoryId >= LEGACY_MAIN_CATEGORY_ID_OFFSET) {
    main = main ?? categoryId - LEGACY_MAIN_CATEGORY_ID_OFFSET;
  } else if (categoryId != null && main == null && sub == null) {
    sub = categoryId;
  } else if (categoryId != null && main == null && sub != null && categoryId !== sub) {
    main = categoryId;
  }

  if (main != null) next.set(MAIN_PARAM, String(main));
  if (sub != null) next.set(SUB_PARAM, String(sub));
}

export function parsePublicMenuViewFromSearchParams(
  searchParams: URLSearchParams,
  supportsSubCategory = false,
): PublicMenuUrlViewBase | null {
  const productId = parsePositiveInt(searchParams.get(PRODUCT_ID_PARAM));
  const { categoryId, mainCategoryId, subCategoryId } = readCategoryQuery(
    searchParams,
    supportsSubCategory,
  );

  if (productId != null) {
    return {
      type: "product",
      productId,
      categoryId,
      mainCategoryId,
      subCategoryId,
    };
  }

  if (categoryId != null) {
    return {
      type: "category",
      categoryId,
      mainCategoryId,
      subCategoryId,
    };
  }

  return null;
}

export function buildSearchParamsForView(
  view: PublicMenuUrlViewBase,
  current: URLSearchParams,
  _supportsSubCategory: boolean,
): URLSearchParams {
  const next = new URLSearchParams();

  for (const [key, value] of current.entries()) {
    if (PRESERVED_PARAMS.has(key)) {
      next.set(key, value);
    }
  }

  if (view.type === "category") {
    writeCategoryQuery(next, view.categoryId, view.mainCategoryId, view.subCategoryId);
    return next;
  }

  if (view.type === "product") {
    next.set(PRODUCT_ID_PARAM, String(view.productId));
    writeCategoryQuery(next, view.categoryId, view.mainCategoryId, view.subCategoryId);
    return next;
  }

  return next;
}

function viewsEqual(a: PublicMenuUrlViewBase, b: PublicMenuUrlViewBase): boolean {
  if (a.type !== b.type) return false;
  if (a.type === "home" && b.type === "home") return true;
  if (a.type === "category" && b.type === "category") {
    return (
      a.categoryId === b.categoryId &&
      (a.mainCategoryId ?? null) === (b.mainCategoryId ?? null) &&
      (a.subCategoryId ?? null) === (b.subCategoryId ?? null)
    );
  }
  if (a.type === "product" && b.type === "product") {
    return (
      a.productId === b.productId &&
      (a.categoryId ?? null) === (b.categoryId ?? null) &&
      (a.mainCategoryId ?? null) === (b.mainCategoryId ?? null) &&
      (a.subCategoryId ?? null) === (b.subCategoryId ?? null)
    );
  }
  return false;
}

function searchParamsEqual(a: URLSearchParams, b: URLSearchParams): boolean {
  return a.toString() === b.toString();
}

type UsePublicMenuViewStateOptions = {
  supportsSubCategory?: boolean;
};

export function usePublicMenuViewState<T extends PublicMenuUrlViewBase>(
  defaultView: T,
  options: UsePublicMenuViewStateOptions = {},
): [T, React.Dispatch<React.SetStateAction<T>>, PublicMenuViewNavigation] {
  const supportsSubCategory = options.supportsSubCategory ?? false;
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [view, setView] = useState<T>(defaultView);
  const viewRef = useRef(view);
  const skipViewToUrlSync = useRef(false);
  const urlSyncModeRef = useRef<UrlSyncMode>("push");

  viewRef.current = view;

  useEffect(() => {
    const fromUrl =
      parsePublicMenuViewFromSearchParams(searchParams, supportsSubCategory) ??
      ({ type: "home" } as PublicMenuUrlViewBase);

    if (viewsEqual(fromUrl, viewRef.current)) return;

    skipViewToUrlSync.current = true;
    setView(fromUrl as T);
  }, [searchParams, supportsSubCategory]);

  useEffect(() => {
    if (skipViewToUrlSync.current) {
      skipViewToUrlSync.current = false;
      return;
    }

    const desired = buildSearchParamsForView(view, searchParams, supportsSubCategory);
    if (searchParamsEqual(desired, searchParams)) return;

    const query = desired.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    const mode = urlSyncModeRef.current;
    urlSyncModeRef.current = "push";

    if (mode === "replace") {
      router.replace(url, { scroll: false });
      return;
    }

    router.push(url, { scroll: false });
  }, [view, pathname, router, searchParams, supportsSubCategory]);

  const setViewWithPush = useCallback<React.Dispatch<React.SetStateAction<T>>>((value) => {
    urlSyncModeRef.current = "push";
    skipViewToUrlSync.current = false;
    setView(value);
  }, []);

  const replaceView = useCallback(
    (nextView: PublicMenuUrlViewBase) => {
      urlSyncModeRef.current = "replace";
      skipViewToUrlSync.current = false;
      setView(nextView as T);
    },
    [],
  );

  const goBack = useCallback(() => {
    skipViewToUrlSync.current = true;
    router.back();
  }, [router]);

  return [view, setViewWithPush, { replaceView, goBack }];
}
