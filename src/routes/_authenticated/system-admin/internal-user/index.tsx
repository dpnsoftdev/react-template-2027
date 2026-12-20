import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import {
  InternalUserManagementView,
  internalUserQueries,
  internalUserSearchSchema,
  type InternalUserFilters,
} from "@/features/internal-users";

function InternalUserManagementPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(internalUserQueries.list(search));

  const handleFiltersChange = (next: Partial<InternalUserFilters>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...next,
      }),
    });
  };

  return (
    <InternalUserManagementView
      response={data}
      filters={search}
      onFiltersChange={handleFiltersChange}
    />
  );
}

export const Route = createFileRoute(
  "/_authenticated/system-admin/internal-user/",
)({
  validateSearch: internalUserSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(internalUserQueries.list(deps)),
  component: InternalUserManagementPage,
});
