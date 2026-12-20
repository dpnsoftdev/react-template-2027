import { z } from "zod";

export const InternalUserStatusSchema = z.enum(["ACTIVE", "INACTIVE"]);

export const InternalUserLabelSchema = z.enum([
  "Sourcing Leader",
  "Commodity Manager",
  "Buyer",
]);

export const InternalUserSortFieldSchema = z.enum([
  "sso",
  "lastName",
  "firstName",
  "email",
  "site",
  "region",
  "label",
  "status",
]);

export const InternalUserSortDirectionSchema = z.enum(["asc", "desc"]);

export const InternalUserSchema = z.object({
  id: z.string(),
  sso: z.string(),
  lastName: z.string(),
  firstName: z.string(),
  email: z.string(),
  site: z.string(),
  region: z.string(),
  label: InternalUserLabelSchema,
  status: InternalUserStatusSchema,
});

export const InternalUserPaginationSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
});

export const InternalUserSummarySchema = z.object({
  totalUsers: z.number().int().min(0),
  activeUsers: z.number().int().min(0),
  inactiveUsers: z.number().int().min(0),
});

export const InternalUserListResponseSchema = z.object({
  data: z.array(InternalUserSchema),
  pagination: InternalUserPaginationSchema,
  summary: InternalUserSummarySchema,
});

export const internalUserSearchSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20).catch(20),
  search: z.string().trim().optional().catch(undefined),
  sortBy: InternalUserSortFieldSchema.optional().catch(undefined),
  sortDir: InternalUserSortDirectionSchema.optional().catch(undefined),
});

export type InternalUserStatus = z.infer<typeof InternalUserStatusSchema>;
export type InternalUserLabel = z.infer<typeof InternalUserLabelSchema>;
export type InternalUserSortField = z.infer<typeof InternalUserSortFieldSchema>;
export type InternalUserSortDirection = z.infer<
  typeof InternalUserSortDirectionSchema
>;
export type InternalUser = z.infer<typeof InternalUserSchema>;
export type InternalUserPagination = z.infer<
  typeof InternalUserPaginationSchema
>;
export type InternalUserSummary = z.infer<typeof InternalUserSummarySchema>;
export type InternalUserListResponse = z.infer<
  typeof InternalUserListResponseSchema
>;
export type InternalUserFilters = z.infer<typeof internalUserSearchSchema>;
