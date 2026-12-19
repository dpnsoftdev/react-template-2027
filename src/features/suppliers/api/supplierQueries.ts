import { queryOptions } from "@tanstack/react-query";

import {
  SupplierListResponseSchema,
  SupplierSchema,
  type Supplier,
  type SupplierFilters,
  type SupplierListResponse,
  type SupplierSortField,
  type SupplierStatus,
} from "@/features/suppliers/schemas/supplierSchemas";
import { http } from "@/lib/http";

/**
 * Flip to `false` once the backend `/suppliers` endpoints are live.
 * All requests already route through the shared Axios `http` client
 * and validate responses with Zod schemas.
 */
export const USE_MOCK_SUPPLIERS = true;

export const SUPPLIERS_ENDPOINT = "/suppliers";

const INITIAL_MOCK_SUPPLIERS: readonly Supplier[] = [
  {
    id: "sup_101",
    name: "Acme Supplies Ltd.",
    sapVendorId: "0001048291",
    vat: "0312456789",
    region: "VN",
    status: "ACTIVE",
    manufacturingLocation: "Ho Chi Minh City, VN",
    representative: "contact@acmesupplies.vn",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 5,
  },
  {
    id: "sup_102",
    name: "Atlas Supply Co.",
    sapVendorId: "0001048292",
    vat: "9028432",
    region: "NA",
    status: "ACTIVE",
    manufacturingLocation: "Boston, MA, US",
    representative: "atlas.supply@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 4,
  },
  {
    id: "sup_103",
    name: "Rhine Parts GmbH",
    sapVendorId: "0001048293",
    vat: "1292304",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Berlin, Germany",
    representative: "rhine.parts@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 3,
  },
  {
    id: "sup_104",
    name: "Deccan Supply Ltd",
    sapVendorId: "0001048294",
    vat: "4932805",
    region: "IND",
    status: "ACTIVE",
    manufacturingLocation: "Pune, India",
    representative: "deccan.supply@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 4,
  },
  {
    id: "sup_105",
    name: "Lumiere Trade SAS",
    sapVendorId: "0001048295",
    vat: "093284032",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Lyon, France",
    representative: "lumiere.trade@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 2,
  },
  {
    id: "sup_106",
    name: "Cedar Works Inc.",
    sapVendorId: "0001048296",
    vat: "02942-30",
    region: "NA",
    status: "ACTIVE",
    manufacturingLocation: "Austin, TX, US",
    representative: "cedar.works@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 3,
  },
  {
    id: "sup_107",
    name: "Aravalli Parts Ltd",
    sapVendorId: "0001048297",
    vat: "234-0923",
    region: "IND",
    status: "INACTIVE",
    manufacturingLocation: "Delhi, India",
    representative: "aravalli.parts@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 2,
  },
  {
    id: "sup_108",
    name: "Alba Materials SRL",
    sapVendorId: "0001048298",
    vat: "3294872398",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Milan, Italy",
    representative: "alba.materials@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 4,
  },
  {
    id: "sup_109",
    name: "Solana Supply SL",
    sapVendorId: "0001048299",
    vat: "59834503",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Madrid, Spain",
    representative: "solana.supply@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 3,
  },
  {
    id: "sup_110",
    name: "Cascadia Parts Inc.",
    sapVendorId: "0001048300",
    vat: "1209843A",
    region: "NA",
    status: "ACTIVE",
    manufacturingLocation: "Seattle, WA, US",
    representative: "cascadia.parts@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 5,
  },
  {
    id: "sup_111",
    name: "Konkan Trade Ltd",
    sapVendorId: "0001048301",
    vat: "3290423",
    region: "IND",
    status: "INACTIVE",
    manufacturingLocation: "Mumbai, India",
    representative: "konkan.trade@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 2,
  },
  {
    id: "sup_112",
    name: "Clover Supply Ltd",
    sapVendorId: "0001048302",
    vat: "123049823094",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Dublin, Ireland",
    representative: "clover.supply@example.com",
    lastModifiedTime: "2024-08-07 14:23:50 UTC",
    userCount: 4,
  },
  {
    id: "sup_113",
    name: "Mekong Precision Co.",
    sapVendorId: "0001048303",
    vat: "0315902841",
    region: "VN",
    status: "ACTIVE",
    manufacturingLocation: "Da Nang, VN",
    representative: "ops@mekongprecision.vn",
    lastModifiedTime: "2024-08-06 09:15:10 UTC",
    userCount: 3,
  },
  {
    id: "sup_114",
    name: "Nordic Components AB",
    sapVendorId: "0001048304",
    vat: "SE5568029140",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Gothenburg, Sweden",
    representative: "nordic.comp@example.com",
    lastModifiedTime: "2024-08-05 16:40:22 UTC",
    userCount: 3,
  },
  {
    id: "sup_115",
    name: "Red River Logistics JSC",
    sapVendorId: "0001048305",
    vat: "0108392014",
    region: "VN",
    status: "ACTIVE",
    manufacturingLocation: "Ha Noi, VN",
    representative: "admin@redriverlogistics.vn",
    lastModifiedTime: "2024-08-05 11:05:44 UTC",
    userCount: 4,
  },
  {
    id: "sup_116",
    name: "Pacific Rim Metals Pte",
    sapVendorId: "0001048306",
    vat: "SG201849201K",
    region: "APAC",
    status: "ACTIVE",
    manufacturingLocation: "Jurong, Singapore",
    representative: "sales@pacificrimmetals.sg",
    lastModifiedTime: "2024-08-04 08:52:19 UTC",
    userCount: 3,
  },
  {
    id: "sup_117",
    name: "Summit Industrial Corp.",
    sapVendorId: "0001048307",
    vat: "84-2938401",
    region: "NA",
    status: "INACTIVE",
    manufacturingLocation: "Denver, CO, US",
    representative: "summit.ind@example.com",
    lastModifiedTime: "2024-08-03 18:12:00 UTC",
    userCount: 2,
  },
  {
    id: "sup_118",
    name: "Vinh Phuong Packaging Ltd.",
    sapVendorId: "0001048308",
    vat: "0309482716",
    region: "VN",
    status: "ACTIVE",
    manufacturingLocation: "Binh Duong, VN",
    representative: "info@vinhphuongpack.vn",
    lastModifiedTime: "2024-08-03 10:30:12 UTC",
    userCount: 5,
  },
  {
    id: "sup_119",
    name: "Kyoto Automation KK",
    sapVendorId: "0001048309",
    vat: "JP4010001928",
    region: "APAC",
    status: "ACTIVE",
    manufacturingLocation: "Kyoto, Japan",
    representative: "kyoto.auto@example.com",
    lastModifiedTime: "2024-08-02 13:47:05 UTC",
    userCount: 3,
  },
  {
    id: "sup_120",
    name: "Danube Engineering Kft",
    sapVendorId: "0001048310",
    vat: "HU24918273",
    region: "EU",
    status: "ACTIVE",
    manufacturingLocation: "Budapest, Hungary",
    representative: "danube.eng@example.com",
    lastModifiedTime: "2024-08-01 07:19:33 UTC",
    userCount: 3,
  },
];

let mockSuppliersStore: Supplier[] = INITIAL_MOCK_SUPPLIERS.map((supplier) => ({
  ...supplier,
}));

function getComparableValue(
  supplier: Supplier,
  field: SupplierSortField,
): string {
  return String(supplier[field] ?? "").toLowerCase();
}

function buildSummary(suppliers: readonly Supplier[]) {
  let activeSuppliers = 0;
  let inactiveSuppliers = 0;
  let totalSupplierUsers = 0;

  for (const supplier of suppliers) {
    if (supplier.status === "ACTIVE") {
      activeSuppliers += 1;
    } else {
      inactiveSuppliers += 1;
    }
    totalSupplierUsers += supplier.userCount ?? 0;
  }

  return {
    totalSuppliers: suppliers.length,
    activeSuppliers,
    inactiveSuppliers,
    totalSupplierUsers,
  };
}

export async function fetchSuppliers(
  filters: SupplierFilters,
): Promise<SupplierListResponse> {
  if (!USE_MOCK_SUPPLIERS) {
    const response = await http.get<unknown, unknown>(SUPPLIERS_ENDPOINT, {
      params: {
        page: filters.page,
        pageSize: filters.pageSize,
        search: filters.search,
        sortBy: filters.sortBy,
        sortDir: filters.sortDir,
      },
    });
    return SupplierListResponseSchema.parse(response);
  }

  const normalizedQuery = filters.search?.trim().toLowerCase();

  const filtered = mockSuppliersStore.filter((supplier) => {
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      supplier.id,
      supplier.name,
      supplier.sapVendorId,
      supplier.vat,
      supplier.region,
      supplier.manufacturingLocation ?? "",
      supplier.representative ?? "",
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

  return SupplierListResponseSchema.parse({
    data: pageItems,
    pagination: {
      page: filters.page,
      pageSize: filters.pageSize,
      total: sorted.length,
    },
    summary: buildSummary(mockSuppliersStore),
  });
}

export interface UpdateSupplierStatusPayload {
  id: string;
  status: SupplierStatus;
}

export async function updateSupplierStatus(
  payload: UpdateSupplierStatusPayload,
): Promise<Supplier> {
  if (!USE_MOCK_SUPPLIERS) {
    const response = await http.patch<unknown, unknown>(
      `${SUPPLIERS_ENDPOINT}/${payload.id}/status`,
      { status: payload.status },
    );
    return SupplierSchema.parse(response);
  }

  const nowUtc = new Date()
    .toISOString()
    .replace("T", " ")
    .replace(/\.\d{3}Z$/, " UTC");

  let updatedSupplier: Supplier | undefined;
  mockSuppliersStore = mockSuppliersStore.map((supplier) => {
    if (supplier.id !== payload.id) {
      return supplier;
    }
    updatedSupplier = {
      ...supplier,
      status: payload.status,
      lastModifiedTime: nowUtc,
    };
    return updatedSupplier;
  });

  if (!updatedSupplier) {
    throw new Error(`Supplier "${payload.id}" not found`);
  }

  return SupplierSchema.parse(updatedSupplier);
}

export const supplierQueries = {
  all: () => ["suppliers"] as const,
  list: (filters: SupplierFilters) =>
    queryOptions({
      queryKey: [...supplierQueries.all(), "list", filters] as const,
      queryFn: () => fetchSuppliers(filters),
    }),
};
