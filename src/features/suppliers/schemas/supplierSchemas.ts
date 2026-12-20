import { z } from "zod";

export const SupplierStatusSchema = z.enum(["ACTIVE", "INACTIVE"]);

export const SupplierSortFieldSchema = z.enum([
  "sapVendorId",
  "name",
  "vat",
  "manufacturingLocation",
  "country",
  "commodityTier1",
  "commodityTier2",
  "representative",
  "lastLogin",
  "delayFocus",
  "status",
]);

export const SortDirectionSchema = z.enum(["asc", "desc"]);

export const SupplierSchema = z.object({
  id: z.string(),
  name: z.string(),
  sapVendorId: z.string(),
  vat: z.string(),
  country: z.string(),
  commodityTier1: z.string().optional(),
  commodityTier2: z.string().optional(),
  delayFocus: z.boolean(),
  exceptionalSupplier: z.boolean(),
  status: SupplierStatusSchema,
  manufacturingLocation: z.string().optional(),
  representative: z.string().optional(),
  lastLogin: z.string().optional(),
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
  exceptionalSupplier: z
    .union([z.boolean(), z.enum(["true", "false"])])
    .transform((value) => value === true || value === "true")
    .optional()
    .catch(undefined),
  sortBy: SupplierSortFieldSchema.optional().catch(undefined),
  sortDir: SortDirectionSchema.optional().catch(undefined),
});

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required`);

const requiredEmail = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .pipe(z.email("Wrong email format"));

export const SupplierEditFormSchema = z.object({
  sapVendorId: requiredText("SAP Vendor Code"),
  name: requiredText("Supplier name"),
  vat: requiredText("Tax Code"),
  manufacturingLocation: requiredText("Manufacturing location"),
  role: requiredText("Role"),
  representativeEmail: requiredEmail("Email"),
  delayFocus: z.boolean(),
  l1EscalationName: requiredText("Full name"),
  l1EscalationTitle: requiredText("Job title"),
  l1EscalationEmail: requiredEmail("Work email"),
  l2EscalationName: requiredText("Full name"),
  l2EscalationTitle: requiredText("Job title"),
  l2EscalationEmail: requiredEmail("Work email"),
  l3EscalationName: requiredText("Full name"),
  l3EscalationTitle: requiredText("Job title"),
  l3EscalationEmail: requiredEmail("Work email"),
});

export type SupplierEditFormValues = z.infer<typeof SupplierEditFormSchema>;
export type SupplierStatus = z.infer<typeof SupplierStatusSchema>;
export type SupplierSortField = z.infer<typeof SupplierSortFieldSchema>;
export type SortDirection = z.infer<typeof SortDirectionSchema>;
export type Supplier = z.infer<typeof SupplierSchema>;
export type SupplierPagination = z.infer<typeof SupplierPaginationSchema>;
export type SupplierSummary = z.infer<typeof SupplierSummarySchema>;
export type SupplierListResponse = z.infer<typeof SupplierListResponseSchema>;
export type SupplierFilters = z.infer<typeof supplierSearchSchema>;
