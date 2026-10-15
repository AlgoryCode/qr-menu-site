import type { MenuProductApiItem } from "@/lib/api";
import type { TaxonomyNavNode } from "@/components/menu-templates/types";
import { filterProductsByNavNode, findCategoryById } from "@/components/menu-templates/types";

export type CleverDishScribeView =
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

export function pickFeaturedProducts(products: MenuProductApiItem[]): MenuProductApiItem[] {
  const recommended = products.filter((p) => p.chefRecommended && p.available !== false);
  if (recommended.length > 0) {
    return recommended.slice(0, 4);
  }
  return products.filter((p) => p.available !== false).slice(0, 2);
}

export function findCategoryNode(
  categories: TaxonomyNavNode[],
  categoryId: number,
): TaxonomyNavNode | null {
  return findCategoryById(categories, categoryId);
}
