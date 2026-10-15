import type { MenuProductApiItem } from "@/lib/api";
import type { TaxonomyNavNode } from "@/components/menu-templates/types";
import { filterProductsByNavNode, findCategoryById } from "@/components/menu-templates/types";

export type TechGourmetView =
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
