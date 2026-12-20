import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import {
  supplierExternalUserQueries,
  supplierExternalUserSearchSchema,
  SupplierExternalUserView,
  type SupplierExternalUserFilters,
} from "@/features/suppliers";

function SupplierExternalUserPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(supplierExternalUserQueries.list(search));

  const handleFiltersChange = (next: Partial<SupplierExternalUserFilters>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...next,
      }),
    });
  };

  return (
    <SupplierExternalUserView
      response={data}
      filters={search}
      onFiltersChange={handleFiltersChange}
    />
  );
}

export const Route = createFileRoute(
  "/_authenticated/system-admin/supplier-management/external-user",
)({
  validateSearch: supplierExternalUserSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(supplierExternalUserQueries.list(deps)),
  component: SupplierExternalUserPage,
});
