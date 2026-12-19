import { z } from "zod";

export const SupplierStatusSchema = z.enum(["ACTIVE", "INACTIVE"]);

export const SupplierSortFieldSchema = z.enum([
  "id",
  "name",
  "vat",
  "manufacturingLocation",
  "region",
  "representative",
  "lastModifiedTime",
  "status",
]);

export const SortDirectionSchema = z.enum(["asc", "desc"]);

export const SupplierSchema = z.object({
  id: z.string(),
  name: z.string(),
  sapVendorId: z.string(),
  vat: z.string(),
  region: z.string(),
  status: SupplierStatusSchema,
  manufacturingLocation: z.string().optional(),
  representative: z.string().optional(),
  lastModifiedTime: z.string().optional(),
  userCount: z.number().int().min(0).optional(),
});

export const SupplierPaginationSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  total: z.number().int().min(0),
});

export const SupplierSummarySchema = z.object({
  totalSuppliers: z.number().int().min(0),
  activeSuppliers: z.number().int().min(0),
  inactiveSuppliers: z.number().int().min(0),
  totalSupplierUsers: z.number().int().min(0),
});

export const SupplierListResponseSchema = z.object({
  data: z.array(SupplierSchema),
  pagination: SupplierPaginationSchema,
  summary: SupplierSummarySchema.optional(),
});

export const supplierSearchSchema = z.object({
  page: z.coerce.number().int().min(1).default(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10).catch(10),
  search: z.string().trim().optional().catch(undefined),
  sortBy: SupplierSortFieldSchema.optional().catch(undefined),
  sortDir: SortDirectionSchema.optional().catch(undefined),
});

export type SupplierStatus = z.infer<typeof SupplierStatusSchema>;
export type SupplierSortField = z.infer<typeof SupplierSortFieldSchema>;
export type SortDirection = z.infer<typeof SortDirectionSchema>;
export type Supplier = z.infer<typeof SupplierSchema>;
export type SupplierPagination = z.infer<typeof SupplierPaginationSchema>;
export type SupplierSummary = z.infer<typeof SupplierSummarySchema>;
export type SupplierListResponse = z.infer<typeof SupplierListResponseSchema>;
export type SupplierFilters = z.infer<typeof supplierSearchSchema>;
