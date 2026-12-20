import { queryOptions } from "@tanstack/react-query";

import {
  InternalUserListResponseSchema,
  InternalUserSchema,
  type InternalUser,
  type InternalUserFilters,
  type InternalUserListResponse,
  type InternalUserSortField,
  type InternalUserStatus,
} from "@/features/internal-users/schemas/internalUserSchemas";
import { http } from "@/lib/http";

export const INTERNAL_USERS_ENDPOINT = "/api/v1/internal-users";
export const USE_MOCK_INTERNAL_USERS = true;

const INITIAL_MOCK_INTERNAL_USERS: readonly InternalUser[] = [
  {
    id: "usr_101",
    sso: "3100252",
    lastName: "Lane",
    firstName: "Philip",
    email: "dien@ge.com",
    site: "NA",
    region: "NA",
    label: "Sourcing Leader",
    status: "ACTIVE",
  },
  {
    id: "usr_102",
    sso: "5596755",
    lastName: "Richards",
    firstName: "Courtney",
    email: "nhi@ge.com",
    site: "EU",
    region: "EU",
    label: "Commodity Manager",
    status: "ACTIVE",
  },
  {
    id: "usr_103",
    sso: "3476545",
    lastName: "Edwards",
    firstName: "Colleen",
    email: "dien@ge.com",
    site: "IND",
    region: "IND",
    label: "Buyer",
    status: "ACTIVE",
  },
  {
    id: "usr_104",
    sso: "1888474",
    lastName: "Hawkins",
    firstName: "Darlene",
    email: "phuong@ge.com",
    site: "EU",
    region: "EU",
    label: "Sourcing Leader",
    status: "ACTIVE",
  },
  {
    id: "usr_105",
    sso: "9717325",
    lastName: "Fox",
    firstName: "Cody",
    email: "phuong@ge.com",
    site: "NA",
    region: "NA",
    label: "Commodity Manager",
    status: "ACTIVE",
  },
  {
    id: "usr_106",
    sso: "1853481",
    lastName: "Fox",
    firstName: "Kyle",
    email: "dien@ge.com",
    site: "IND",
    region: "IND",
    label: "Buyer",
    status: "INACTIVE",
  },
  {
    id: "usr_107",
    sso: "3835405",
    lastName: "Hawkins",
    firstName: "Victoria",
    email: "phi@ge.com",
    site: "EU",
    region: "EU",
    label: "Sourcing Leader",
    status: "ACTIVE",
  },
  {
    id: "usr_108",
    sso: "5473185",
    lastName: "Lane",
    firstName: "Arthur",
    email: "phi@ge.com",
    site: "EU",
    region: "EU",
    label: "Commodity Manager",
    status: "ACTIVE",
  },
  {
    id: "usr_109",
    sso: "7848759",
    lastName: "Warren",
    firstName: "Soham",
    email: "john@ge.com",
    site: "NA",
    region: "NA",
    label: "Buyer",
    status: "ACTIVE",
  },
  {
    id: "usr_110",
    sso: "5943739",
    lastName: "Richards",
    firstName: "Eduardo",
    email: "john@ge.com",
    site: "IND",
    region: "IND",
    label: "Commodity Manager",
    status: "INACTIVE",
  },
  {
    id: "usr_111",
    sso: "9840138",
    lastName: "Richards",
    firstName: "Mitchell",
    email: "john@ge.com",
    site: "EU",
    region: "EU",
    label: "Sourcing Leader",
    status: "ACTIVE",
  },
];

let mockInternalUsersStore: InternalUser[] = INITIAL_MOCK_INTERNAL_USERS.map(
  (user) => ({ ...user }),
);

function getComparableValue(
  user: InternalUser,
  field: InternalUserSortField,
): string {
  return String(user[field] ?? "").toLowerCase();
}

function buildSummary(users: readonly InternalUser[]) {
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

export async function fetchInternalUsers(
  filters: InternalUserFilters,
): Promise<InternalUserListResponse> {
  if (!USE_MOCK_INTERNAL_USERS) {
    const response = await http.get<unknown, unknown>(INTERNAL_USERS_ENDPOINT, {
      params: {
        page: filters.page,
        pageSize: filters.pageSize,
        search: filters.search,
        sortBy: filters.sortBy,
        sortDir: filters.sortDir,
      },
    });
    return InternalUserListResponseSchema.parse(response);
  }

  const normalizedQuery = filters.search?.trim().toLowerCase();

  const filtered = mockInternalUsersStore.filter((user) => {
    if (!normalizedQuery) {
      return true;
    }

    const fullName = `${user.firstName} ${user.lastName}`;
    const reversedFullName = `${user.lastName} ${user.firstName}`;

    const haystack = [
      user.sso,
      user.firstName,
      user.lastName,
      fullName,
      reversedFullName,
      user.email,
      user.site,
      user.region,
      user.label,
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

  return InternalUserListResponseSchema.parse({
    data: pageItems,
    pagination: {
      page: filters.page,
      pageSize: filters.pageSize,
      total: sorted.length,
    },
    summary: buildSummary(mockInternalUsersStore),
  });
}

export interface UpdateInternalUserStatusPayload {
  id: string;
  status: InternalUserStatus;
}

export async function updateInternalUserStatus(
  payload: UpdateInternalUserStatusPayload,
): Promise<InternalUser> {
  if (!USE_MOCK_INTERNAL_USERS) {
    const response = await http.patch<unknown, unknown>(
      `${INTERNAL_USERS_ENDPOINT}/${payload.id}/status`,
      { status: payload.status },
    );
    return InternalUserSchema.parse(response);
  }

  let updatedUser: InternalUser | undefined;
  mockInternalUsersStore = mockInternalUsersStore.map((user) => {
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
    throw new Error(`Internal user "${payload.id}" not found`);
  }

  return InternalUserSchema.parse(updatedUser);
}

export const internalUserQueries = {
  all: () => ["internal-users"] as const,
  list: (filters: InternalUserFilters) =>
    queryOptions({
      queryKey: [...internalUserQueries.all(), "list", filters] as const,
      queryFn: () => fetchInternalUsers(filters),
    }),
};
