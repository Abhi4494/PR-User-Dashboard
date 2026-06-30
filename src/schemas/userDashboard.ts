import { z } from "zod";

export const LoginBody = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export type LoginBody = z.infer<typeof LoginBody>;

export const ProfileParams = z.object({
  registrationId: z.coerce.number().int().positive(),
});
export type ProfileParams = z.infer<typeof ProfileParams>;

// Generic list query shared by master/lookup list endpoints.
export const MasterListQuery = z.object({
  search: z.string().trim().min(1).optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});
export type MasterListQuery = z.infer<typeof MasterListQuery>;

// Global search across industries, subcategories and products.
export const GlobalSearchQuery = z.object({
  q: z.string().trim().min(1, "q is required"),
  limit: z.coerce.number().int().positive().max(100).default(50),
});
export type GlobalSearchQuery = z.infer<typeof GlobalSearchQuery>;

// Scoped search: drill into a category (-> subcategories + products) or a
// subcategory (-> products). Mirrors the .NET FncGetDataForSubCategoryProductGlobal.
export const ScopedSearchQuery = z.object({
  q: z.string().trim().min(1, "q is required"),
  id: z.coerce
    .number({ invalid_type_error: "id must be a number" })
    .int("id must be an integer")
    .positive("id must be a positive number"),
  type: z.enum(["category", "subcategory"], {
    errorMap: () => ({ message: "type must be 'category' or 'subcategory'" }),
  }),
  limit: z.coerce.number().int().positive().max(100).default(50),
});
export type ScopedSearchQuery = z.infer<typeof ScopedSearchQuery>;

// Subcategory listing requires the parent category id, plus the shared list params.
export const SubcategoryListQuery = MasterListQuery.extend({
  categoryId: z
    .string({ required_error: "categoryId is required" })
    .trim()
    .min(1, "categoryId is required")
    .pipe(
      z.coerce
        .number({ invalid_type_error: "categoryId must be a number" })
        .int("categoryId must be an integer")
        .positive("categoryId must be a positive number")
    ),
});
export type SubcategoryListQuery = z.infer<typeof SubcategoryListQuery>;


export const ProductListQuery = MasterListQuery.extend({
  categoryId: z
    .string()
    .trim()
    .min(1, "categoryId is required")
    .pipe(
      z.coerce
        .number({ invalid_type_error: "categoryId must be a number" })
        .int("categoryId must be an integer")
        .positive("categoryId must be a positive number")
    )
    .optional(),
  SubcategoryId: z
    .string()
    .trim()
    .min(1, "SubcategoryId is required")
    .pipe(
      z.coerce
        .number({ invalid_type_error: "SubcategoryId must be a number" })
        .int("SubcategoryId must be an integer")
        .positive("SubcategoryId must be a positive number")
    )
    .optional(),
});
export type ProductListQuery = z.infer<typeof ProductListQuery>;

// GET /master/product/location query — the product whose mapped locations we want.
export const ProductLocationQuery = z.object({
  productId: z.coerce
    .number({ invalid_type_error: "productId must be a number" })
    .int("productId must be an integer")
    .positive("productId must be a positive number"),
});
export type ProductLocationQuery = z.infer<typeof ProductLocationQuery>;

// GET /master/product/price-trend query.
// productId required; locationId optional (falls back to a location that has
// price data for the product); range selects the time window + granularity.
export const PriceTrendQuery = z.object({
  productId: z.coerce
    .number({ invalid_type_error: "productId must be a number" })
    .int("productId must be an integer")
    .positive("productId must be a positive number"),
  locationId: z
    .string()
    .trim()
    .min(1, "locationId is required")
    .pipe(
      z.coerce
        .number({ invalid_type_error: "locationId must be a number" })
        .int("locationId must be an integer")
        .positive("locationId must be a positive number")
    )
    .optional(),
  range: z
    .enum(["3M", "6M", "1Y", "3Y", "5Y", "All"], {
      errorMap: () => ({ message: "range must be one of 3M, 6M, 1Y, 3Y, 5Y, All" }),
    })
    .default("All"),
});
export type PriceTrendQuery = z.infer<typeof PriceTrendQuery>;

export const UserListQuery = z.object({
  search: z.string().trim().min(1).optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});
export type UserListQuery = z.infer<typeof UserListQuery>;
