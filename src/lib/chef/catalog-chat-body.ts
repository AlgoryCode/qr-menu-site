import { z } from "zod";

const catalogProductSchema = z.object({
  productId: z.number().int().positive(),
  menuId: z.number().int().nonnegative(),
  name: z.string().trim().min(1).max(200),
  description: z.string().max(500).nullable().optional(),
  subCategoryId: z.number().int().nullable().optional(),
  subCategoryName: z.string().max(120).nullable().optional(),
  mainCategoryName: z.string().max(120).nullable().optional(),
  price: z.number().finite().nullable().optional(),
  currency: z.string().trim().max(8).optional(),
  imageUrl: z.string().max(2000).nullable().optional(),
  available: z.boolean().optional(),
  tags: z.array(z.string().max(80)).max(20).optional(),
  allergens: z.array(z.string().max(80)).max(20).optional(),
});

export const chefSearchBodySchema = z.object({
  publicId: z.string().trim().min(1).max(128),
  message: z.string().trim().min(1).max(1000),
  conversationId: z.string().trim().min(1).max(100).optional(),
  products: z.preprocess(
    (value) => (Array.isArray(value) ? value.slice(0, 400) : value),
    z.array(catalogProductSchema).optional(),
  ),
});
