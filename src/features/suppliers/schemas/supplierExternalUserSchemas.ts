import { z } from "zod";

import {
  SortDirectionSchema,
  SupplierPaginationSchema,
  SupplierStatusSchema,
} from "@/features/suppliers/schemas/supplierSchemas";

export const SupplierExternalUserSortFieldSchema = z.enum([
  "username",
  "email",
  "department",
  "manufacturingLocation",
  "region",
  "requestedBy",
  "lastLoginTime",
  "status",
]);

export const EscalationContactSchema = z.object({
  name: z.string(),
  title: z.string(),
  email: z.string(),
});

export const SupplierExternalUserSchema = z.object({
  id: z.string(),
  sapVendorId: z.string(),
  username: z.string(),
  fullName: z.string().optional(),
  role: z.string().optional(),
  email: z.string(),
  department: z.string(),
  manufacturingLocation: z.string().optional(),
  region: z.string(),
  requestedBy: z.string(),
  lastLoginTime: z.string().optional(),
  status: SupplierStatusSchema,
  l1Escalation: EscalationContactSchema.optional(),
  l2Escalation: EscalationContactSchema.optional(),
  l3Escalation: EscalationContactSchema.optional(),
});

const requiredText = (label: string) =>
  z.string().trim().min(1, `${label} is required`);

const requiredEmail = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .pipe(z.email(`Enter a valid ${label.toLowerCase()}`));

export const SupplierExternalUserEditFormSchema = z.object({
  fullName: requiredText("Full Name"),
  role: requiredText("Role"),
  email: requiredEmail("Email"),
  supplierOrganization: requiredText("Supplier Organization"),
  region: requiredText("Region"),
  l1EscalationName: requiredText("L1 Escalation Name"),
  l1EscalationTitle: requiredText("L1 Escalation Title"),
  l1EscalationEmail: requiredEmail("L1 Escalation Email"),
  l2EscalationName: requiredText("L2 Escalation Name"),
  l2EscalationTitle: requiredText("L2 Escalation Title"),
  l2EscalationEmail: requiredEmail("L2 Escalation Email"),
  l3EscalationName: requiredText("L3 Escalation Name"),
  l3EscalationTitle: requiredText("L3 Escalation Title"),
  l3EscalationEmail: requiredEmail("L3 Escalation Email"),
});

export const SupplierExternalUserSupplierInfoSchema = z.object({
  sapVendorId: z.string(),
  name: z.string(),
});

export const SupplierExternalUserSummarySchema = z.object({
  totalUsers: z.number().int().min(0),
  activeUsers: z.number().int().min(0),
  inactiveUsers: z.number().int().min(0),
});

export const SupplierExternalUserListResponseSchema = z.object({
  supplier: SupplierExternalUserSupplierInfoSchema.optional(),
  data: z.array(SupplierExternalUserSchema),
  pagination: SupplierPaginationSchema,
  summary: SupplierExternalUserSummarySchema,
});

export const supplierExternalUserSearchSchema = z.object({
  sapVendorId: z.string().trim().optional().catch(undefined),
  page: z.coerce.number().int().min(1).default(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10).catch(10),
  search: z.string().trim().optional().catch(undefined),
  sortBy: SupplierExternalUserSortFieldSchema.optional().catch(undefined),
  sortDir: SortDirectionSchema.optional().catch(undefined),
});

export type EscalationContact = z.infer<typeof EscalationContactSchema>;
export type SupplierExternalUserEditFormValues = z.infer<
  typeof SupplierExternalUserEditFormSchema
>;
export type SupplierExternalUserSortField = z.infer<
  typeof SupplierExternalUserSortFieldSchema
>;
export type SupplierExternalUser = z.infer<typeof SupplierExternalUserSchema>;
export type SupplierExternalUserSupplierInfo = z.infer<
  typeof SupplierExternalUserSupplierInfoSchema
>;
export type SupplierExternalUserSummary = z.infer<
  typeof SupplierExternalUserSummarySchema
>;
export type SupplierExternalUserListResponse = z.infer<
  typeof SupplierExternalUserListResponseSchema
>;
export type SupplierExternalUserFilters = z.infer<
  typeof supplierExternalUserSearchSchema
>;
