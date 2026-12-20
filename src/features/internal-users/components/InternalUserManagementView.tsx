import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useTable,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTablePagination,
  DataTableToolbar,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupIcon } from "@/components/ui/input-group";
import {
  internalUserQueries,
  updateInternalUserStatus,
} from "@/features/internal-users/api/internalUserQueries";
import {
  createInternalUserColumns,
  internalUserTableFeatures,
} from "@/features/internal-users/components/internalUserColumns";
import {
  InternalUserSortFieldSchema,
  type InternalUser,
  type InternalUserFilters,
  type InternalUserListResponse,
  type InternalUserStatus,
} from "@/features/internal-users/schemas/internalUserSchemas";

export interface InternalUserManagementViewProps {
  response: InternalUserListResponse;
  filters: InternalUserFilters;
  onFiltersChange: (next: Partial<InternalUserFilters>) => void;
  onAddUser?: () => void;
  onViewUser?: (user: InternalUser) => void;
  onEditUser?: (user: InternalUser) => void;
}

interface KpiCardItem {
  label: string;
  value: number;
}

export function InternalUserManagementView({
  response,
  filters,
  onFiltersChange,
  onAddUser,
  onViewUser,
  onEditUser,
}: InternalUserManagementViewProps) {
  const queryClient = useQueryClient();

  const statusMutation = useMutation({
    mutationFn: updateInternalUserStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: internalUserQueries.all(),
      });
    },
  });

  const handleToggleStatus = (
    user: InternalUser,
    nextStatus: InternalUserStatus,
  ) => {
    statusMutation.mutate({
      id: user.id,
      status: nextStatus,
    });
  };

  const columns = useMemo(
    () =>
      createInternalUserColumns({
        onToggleStatus: handleToggleStatus,
        onView: onViewUser,
        onEdit: onEditUser,
        togglingUserId: statusMutation.isPending
          ? statusMutation.variables?.id
          : null,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      onEditUser,
      onViewUser,
      statusMutation.isPending,
      statusMutation.variables?.id,
    ],
  );

  const paginationState: PaginationState = useMemo(
    () => ({
      pageIndex: Math.max(0, filters.page - 1),
      pageSize: filters.pageSize,
    }),
    [filters.page, filters.pageSize],
  );

  const sortingState: SortingState = useMemo(
    () =>
      filters.sortBy
        ? [{ id: filters.sortBy, desc: filters.sortDir === "desc" }]
        : [],
    [filters.sortBy, filters.sortDir],
  );

  const table = useTable({
    features: internalUserTableFeatures,
    data: response.data,
    columns,
    manualPagination: true,
    manualSorting: true,
    rowCount: response.pagination.total,
    state: {
      pagination: paginationState,
      sorting: sortingState,
    },
    onPaginationChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(paginationState) : updater;
      const pageSizeChanged = next.pageSize !== paginationState.pageSize;
      onFiltersChange({
        page: pageSizeChanged ? 1 : next.pageIndex + 1,
        pageSize: next.pageSize,
      });
    },
    onSortingChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(sortingState) : updater;
      const primarySort = next[0];
      const parsedField = primarySort
        ? InternalUserSortFieldSchema.safeParse(primarySort.id)
        : null;

      onFiltersChange({
        sortBy: parsedField?.success ? parsedField.data : undefined,
        sortDir: parsedField?.success
          ? primarySort.desc
            ? "desc"
            : "asc"
          : undefined,
        page: 1,
      });
    },
  });

  const kpiCards = useMemo<readonly KpiCardItem[]>(
    () => [
      { label: "Total Users", value: response.summary.totalUsers },
      { label: "Active Users", value: response.summary.activeUsers },
      { label: "Inactive Users", value: response.summary.inactiveUsers },
    ],
    [response.summary],
  );

  return (
    <div className="space-y-5">
      <DataTableToolbar className="gap-4">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Internal User Management
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <InputGroup className="w-full max-w-xs sm:w-72">
            <InputGroupIcon>
              <Search aria-hidden="true" />
            </InputGroupIcon>
            <Input
              type="search"
              value={filters.search ?? ""}
              onChange={(event) => {
                const value = event.target.value;
                onFiltersChange({
                  search: value || undefined,
                  page: 1,
                });
              }}
              placeholder="Search by name, SSO"
              aria-label="Search internal users by name or SSO"
            />
          </InputGroup>

          <Button type="button" onClick={onAddUser}>
            <Plus className="size-4" aria-hidden="true" />
            Add User
          </Button>
        </div>
      </DataTableToolbar>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-border bg-card px-5 py-4 text-card-foreground shadow-2xs"
          >
            <p className="text-xs font-medium text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <DataTable
        table={table}
        emptyState={
          filters.search
            ? "No internal users matched your search criteria."
            : "No internal users found."
        }
      >
        <DataTablePagination table={table} pageSizeOptions={[10, 20, 50]} />
      </DataTable>
    </div>
  );
}
