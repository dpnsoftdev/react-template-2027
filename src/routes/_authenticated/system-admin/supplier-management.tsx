import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import {
  SupplierManagementView,
  supplierQueries,
  supplierSearchSchema,
  type SupplierFilters,
} from "@/features/suppliers";

function SupplierManagementPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(supplierQueries.list(search));

  const handleFiltersChange = (next: Partial<SupplierFilters>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...next,
      }),
    });
  };

  return (
    <SupplierManagementView
      response={data}
      filters={search}
      onFiltersChange={handleFiltersChange}
    />
  );
}

export const Route = createFileRoute(
  "/_authenticated/system-admin/supplier-management",
)({
  validateSearch: supplierSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(supplierQueries.list(deps)),
  component: SupplierManagementPage,
});
