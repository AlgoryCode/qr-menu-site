import type { MenuProductApiItem } from "@/lib/api";
import type { TaxonomyNavNode } from "@/components/menu-templates/types";
import { collectCategoryIds, filterProductsByNavNode, findCategoryById } from "@/components/menu-templates/types";
import { luxuryCategoryEmoji } from "./styles";

export type LuxuryView =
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

export function getChildren(
  categories: TaxonomyNavNode[],
  parentId: number | null,
): TaxonomyNavNode[] {
  if (parentId == null) return categories;
  const parent = findCategoryById(categories, parentId);
  return parent?.children ?? [];
}

export function getBreadcrumbs(
  categories: TaxonomyNavNode[],
  categoryId: number,
  kind?: "main" | "sub",
): TaxonomyNavNode[] {
  const trail: TaxonomyNavNode[] = [];

  function walk(
    nodes: TaxonomyNavNode[],
    targetId: number,
    path: TaxonomyNavNode[],
  ): boolean {
    for (const node of nodes) {
      const next = [...path, node];
      if (node.categoryId === targetId && (kind == null || node.kind === kind)) {
        trail.push(...next);
        return true;
      }
      if (walk(node.children ?? [], targetId, next)) return true;
    }
    return false;
  }

  walk(categories, categoryId, []);
  return trail;
}

export function filterProductsForCategory(
  products: MenuProductApiItem[],
  category: TaxonomyNavNode | null,
): MenuProductApiItem[] {
  return filterProductsByNavNode(products, category);
}

export function countProductsForCategory(
  products: MenuProductApiItem[],
  category: TaxonomyNavNode,
): number {
  return filterProductsForCategory(products, category).length;
}

export function popularProducts(products: MenuProductApiItem[], limit = 6) {
  const withImage = products
    .filter((p) => Boolean(p.imageUrl) && p.available !== false)
    .sort((a, b) => a.sortOrder - b.sortOrder);
  if (withImage.length > 0) return withImage.slice(0, limit);
  return [...products].sort((a, b) => a.sortOrder - b.sortOrder).slice(0, limit);
}

export function categoryEmojiFor(
  category: TaxonomyNavNode,
  rootCategories: TaxonomyNavNode[],
) {
  const index = Math.max(
    0,
    rootCategories.findIndex((c) => c.categoryId === category.categoryId),
  );
  const rootIndex =
    index >= 0
      ? index
      : rootCategories.findIndex((root) =>
          collectCategoryIds(root).includes(category.categoryId),
        );
  return luxuryCategoryEmoji(rootIndex >= 0 ? rootIndex : category.categoryId);
}

export function formatNutritionValue(
  value: number | string | null | undefined,
): string | null {
  if (value == null || value === "") return null;
  return String(value);
}
