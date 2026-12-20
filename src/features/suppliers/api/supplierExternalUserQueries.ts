import { queryOptions } from "@tanstack/react-query";

import {
  getMockSupplierBySapVendorId,
  SUPPLIERS_ENDPOINT,
  USE_MOCK_SUPPLIERS,
} from "@/features/suppliers/api/supplierQueries";
import {
  SupplierExternalUserListResponseSchema,
  SupplierExternalUserSchema,
  type SupplierExternalUser,
  type SupplierExternalUserEditFormValues,
  type SupplierExternalUserFilters,
  type SupplierExternalUserListResponse,
  type SupplierExternalUserSortField,
} from "@/features/suppliers/schemas/supplierExternalUserSchemas";
import type { SupplierStatus } from "@/features/suppliers/schemas/supplierSchemas";
import { http } from "@/lib/http";

const INITIAL_MOCK_EXTERNAL_USERS: readonly SupplierExternalUser[] = [
  // SAP Vendor ID: 0001048291 (Acme Supplies Ltd.)
  {
    id: "ext_101",
    sapVendorId: "0001048291",
    username: "alex.morgan",
    email: "dien@acmesupplies.vn",
    department: "Operations",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "dien@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_102",
    sapVendorId: "0001048291",
    username: "sarah_chen",
    email: "nhi@acmesupplies.vn",
    department: "Human Resources",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "nhi@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_103",
    sapVendorId: "0001048291",
    username: "james.wilson",
    email: "james.wilson@acmesupplies.vn",
    department: "Operations",
    manufacturingLocation: "Binh Duong, VN",
    region: "VN",
    requestedBy: "dien@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_104",
    sapVendorId: "0001048291",
    username: "emma_davis",
    email: "phuong@acmesupplies.vn",
    department: "Sales",
    manufacturingLocation: "Da Nang, VN",
    region: "VN",
    requestedBy: "phuong@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_105",
    sapVendorId: "0001048291",
    username: "ryan.parker",
    email: "ryan.parker@acmesupplies.vn",
    department: "Sales",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "phuong@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_106",
    sapVendorId: "0001048291",
    username: "olivia.brown",
    email: "olivia.brown@acmesupplies.vn",
    department: "Operations",
    manufacturingLocation: "Ha Noi, VN",
    region: "VN",
    requestedBy: "dien@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "INACTIVE",
  },
  {
    id: "ext_107",
    sapVendorId: "0001048291",
    username: "daniel_kim",
    email: "phi@acmesupplies.vn",
    department: "Finance",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "phi@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_108",
    sapVendorId: "0001048291",
    username: "mia.thompson",
    email: "mia.thompson@acmesupplies.vn",
    department: "Finance",
    manufacturingLocation: "Binh Duong, VN",
    region: "VN",
    requestedBy: "phi@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_109",
    sapVendorId: "0001048291",
    username: "noah.miller",
    email: "john@acmesupplies.vn",
    department: "Engineering",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "john@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_110",
    sapVendorId: "0001048291",
    username: "sophie_taylor",
    email: "sophie.taylor@acmesupplies.vn",
    department: "Engineering",
    manufacturingLocation: "Da Nang, VN",
    region: "VN",
    requestedBy: "john@acmesupplies.vn",
    lastLoginTime: "2024-08-07 14:23:50 UTC",
    status: "INACTIVE",
  },
  {
    id: "ext_111",
    sapVendorId: "0001048291",
    username: "liam.patel",
    email: "liam.patel@acmesupplies.vn",
    department: "Engineering",
    manufacturingLocation: "Ho Chi Minh City, VN",
    region: "VN",
    requestedBy: "john@acmesupplies.vn",
    lastLoginTime: "2024-08-06 11:15:30 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_112",
    sapVendorId: "0001048291",
    username: "chloe_nguyen",
    email: "chloe.nguyen@acmesupplies.vn",
    department: "Operations",
    manufacturingLocation: "Ha Noi, VN",
    region: "VN",
    requestedBy: "dien@acmesupplies.vn",
    lastLoginTime: "2024-08-05 09:42:18 UTC",
    status: "ACTIVE",
  },

  // SAP Vendor ID: 0001048292 (Atlas Supply Co.)
  {
    id: "ext_201",
    sapVendorId: "0001048292",
    username: "ethan.brooks",
    email: "ethan.brooks@atlassupply.com",
    department: "Operations",
    manufacturingLocation: "Boston, MA, US",
    region: "NA",
    requestedBy: "atlas.supply@example.com",
    lastLoginTime: "2024-08-07 16:10:12 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_202",
    sapVendorId: "0001048292",
    username: "hannah_reed",
    email: "hannah.reed@atlassupply.com",
    department: "Human Resources",
    manufacturingLocation: "Boston, MA, US",
    region: "NA",
    requestedBy: "atlas.supply@example.com",
    lastLoginTime: "2024-08-07 15:04:41 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_203",
    sapVendorId: "0001048292",
    username: "lucas.bennett",
    email: "lucas.bennett@atlassupply.com",
    department: "Sales",
    manufacturingLocation: "Austin, TX, US",
    region: "NA",
    requestedBy: "ethan.brooks@atlassupply.com",
    lastLoginTime: "2024-08-07 12:30:05 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_204",
    sapVendorId: "0001048292",
    username: "grace_foster",
    email: "grace.foster@atlassupply.com",
    department: "Finance",
    manufacturingLocation: "Seattle, WA, US",
    region: "NA",
    requestedBy: "ethan.brooks@atlassupply.com",
    lastLoginTime: "2024-08-06 18:22:00 UTC",
    status: "INACTIVE",
  },
  {
    id: "ext_205",
    sapVendorId: "0001048292",
    username: "mason.hayes",
    email: "mason.hayes@atlassupply.com",
    department: "Engineering",
    manufacturingLocation: "Boston, MA, US",
    region: "NA",
    requestedBy: "atlas.supply@example.com",
    lastLoginTime: "2024-08-06 10:48:33 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_206",
    sapVendorId: "0001048292",
    username: "zoe_carter",
    email: "zoe.carter@atlassupply.com",
    department: "Operations",
    manufacturingLocation: "Denver, CO, US",
    region: "NA",
    requestedBy: "ethan.brooks@atlassupply.com",
    lastLoginTime: "2024-08-05 14:12:19 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_207",
    sapVendorId: "0001048292",
    username: "owen.price",
    email: "owen.price@atlassupply.com",
    department: "Engineering",
    manufacturingLocation: "Seattle, WA, US",
    region: "NA",
    requestedBy: "mason.hayes@atlassupply.com",
    lastLoginTime: "2024-08-04 08:30:55 UTC",
    status: "ACTIVE",
  },
  {
    id: "ext_208",
    sapVendorId: "0001048292",
    username: "claire_ward",
    email: "claire.ward@atlassupply.com",
    department: "Sales",
    manufacturingLocation: "Austin, TX, US",
    region: "NA",
    requestedBy: "lucas.bennett@atlassupply.com",
    lastLoginTime: "2024-08-03 17:05:10 UTC",
    status: "INACTIVE",
  },
];

let mockExternalUsersStore: SupplierExternalUser[] =
  INITIAL_MOCK_EXTERNAL_USERS.map((user) => ({ ...user }));

function getComparableValue(
  user: SupplierExternalUser,
  field: SupplierExternalUserSortField,
): string {
  return String(user[field] ?? "").toLowerCase();
}

function buildSummary(users: readonly SupplierExternalUser[]) {
  let activeUsers = 0;
  let inactiveUsers = 0;

  for (const user of users) {
    if (user.status === "ACTIVE") {
      activeUsers += 1;
    } else {
      inactiveUsers += 1;
    }
  }

  return {
    totalUsers: users.length,
    activeUsers,
    inactiveUsers,
  };
}

export async function fetchSupplierExternalUsers(
  filters: SupplierExternalUserFilters,
): Promise<SupplierExternalUserListResponse> {
  if (!USE_MOCK_SUPPLIERS) {
    const response = await http.get<unknown, unknown>(
      `${SUPPLIERS_ENDPOINT}/${filters.sapVendorId ?? ""}/external-users`,
      {
        params: {
          page: filters.page,
          pageSize: filters.pageSize,
          search: filters.search,
          sortBy: filters.sortBy,
          sortDir: filters.sortDir,
        },
      },
    );
    return SupplierExternalUserListResponseSchema.parse(response);
  }

  const sapVendorId = filters.sapVendorId?.trim();
  const matchedSupplier = sapVendorId
    ? getMockSupplierBySapVendorId(sapVendorId)
    : undefined;

  const supplierUsers = sapVendorId
    ? mockExternalUsersStore.filter((user) => user.sapVendorId === sapVendorId)
    : [];

  const normalizedQuery = filters.search?.trim().toLowerCase();

  const filtered = supplierUsers.filter((user) => {
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      user.username,
      user.email,
      user.department,
      user.manufacturingLocation ?? "",
      user.region,
      user.requestedBy,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = filters.sortBy
    ? [...filtered].sort((a, b) => {
        const left = getComparableValue(a, filters.sortBy!);
        const right = getComparableValue(b, filters.sortBy!);
        const comparison = left.localeCompare(right, undefined, {
          numeric: true,
        });
        return filters.sortDir === "desc" ? -comparison : comparison;
      })
    : filtered;

  const startIndex = (filters.page - 1) * filters.pageSize;
  const pageItems = sorted.slice(startIndex, startIndex + filters.pageSize);

  return SupplierExternalUserListResponseSchema.parse({
    supplier: matchedSupplier
      ? {
          sapVendorId: matchedSupplier.sapVendorId,
          name: matchedSupplier.name,
        }
      : sapVendorId
        ? {
            sapVendorId,
            name: sapVendorId,
          }
        : undefined,
    data: pageItems,
    pagination: {
      page: filters.page,
      pageSize: filters.pageSize,
      total: sorted.length,
    },
    summary: buildSummary(supplierUsers),
  });
}

export interface UpdateSupplierExternalUserStatusPayload {
  id: string;
  sapVendorId: string;
  status: SupplierStatus;
}

export async function updateSupplierExternalUserStatus(
  payload: UpdateSupplierExternalUserStatusPayload,
): Promise<SupplierExternalUser> {
  if (!USE_MOCK_SUPPLIERS) {
    const response = await http.patch<unknown, unknown>(
      `${SUPPLIERS_ENDPOINT}/${payload.sapVendorId}/external-users/${payload.id}/status`,
      { status: payload.status },
    );
    return SupplierExternalUserSchema.parse(response);
  }

  let updatedUser: SupplierExternalUser | undefined;
  mockExternalUsersStore = mockExternalUsersStore.map((user) => {
    if (user.id !== payload.id) {
      return user;
    }
    updatedUser = {
      ...user,
      status: payload.status,
    };
    return updatedUser;
  });

  if (!updatedUser) {
    throw new Error(`External user "${payload.id}" not found`);
  }

  return SupplierExternalUserSchema.parse(updatedUser);
}

export interface SaveSupplierExternalUserPayload {
  id: string;
  sapVendorId: string;
  data: SupplierExternalUserEditFormValues;
}

export async function saveSupplierExternalUser(
  payload: SaveSupplierExternalUserPayload,
): Promise<void> {
  if (USE_MOCK_SUPPLIERS) {
    return;
  }

  await http.put(
    `${SUPPLIERS_ENDPOINT}/${payload.sapVendorId}/external-users/${payload.id}`,
    payload.data,
  );
}

export async function toggleSupplierExternalUserActivation(
  payload: UpdateSupplierExternalUserStatusPayload,
): Promise<void> {
  if (USE_MOCK_SUPPLIERS) {
    return;
  }

  await http.patch(
    `${SUPPLIERS_ENDPOINT}/${payload.sapVendorId}/external-users/${payload.id}/status`,
    { status: payload.status },
  );
}

export const supplierExternalUserQueries = {
  all: () => ["supplier-external-users"] as const,
  list: (filters: SupplierExternalUserFilters) =>
    queryOptions({
      queryKey: [...supplierExternalUserQueries.all(), "list", filters] as const,
      queryFn: () => fetchSupplierExternalUsers(filters),
    }),
};
