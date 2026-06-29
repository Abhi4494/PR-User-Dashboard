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

export const UserListQuery = z.object({
  search: z.string().trim().min(1).optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});
export type UserListQuery = z.infer<typeof UserListQuery>;
