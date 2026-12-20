import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  useTable,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import { Search } from "lucide-react";

import {
  DataTable,
  DataTablePagination,
  DataTableToolbar,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupIcon } from "@/components/ui/input-group";
import {
  supplierExternalUserQueries,
  updateSupplierExternalUserStatus,
} from "@/features/suppliers/api/supplierExternalUserQueries";
import {
  createSupplierExternalUserColumns,
  supplierExternalUserTableFeatures,
} from "@/features/suppliers/components/externalUserColumns";
import { SupplierExternalUserEditDialog } from "@/features/suppliers/components/SupplierExternalUserEditDialog";
import {
  SupplierExternalUserSortFieldSchema,
  type SupplierExternalUser,
  type SupplierExternalUserFilters,
  type SupplierExternalUserListResponse,
} from "@/features/suppliers/schemas/supplierExternalUserSchemas";
import type { SupplierStatus } from "@/features/suppliers/schemas/supplierSchemas";

export interface SupplierExternalUserViewProps {
  response: SupplierExternalUserListResponse;
  filters: SupplierExternalUserFilters;
  onFiltersChange: (next: Partial<SupplierExternalUserFilters>) => void;
}

interface KpiCardItem {
  label: string;
  value: number;
}

export function SupplierExternalUserView({
  response,
  filters,
  onFiltersChange,
}: SupplierExternalUserViewProps) {
  const queryClient = useQueryClient();
  const [editingUser, setEditingUser] = useState<SupplierExternalUser | null>(
    null,
  );

  const statusMutation = useMutation({
    mutationFn: updateSupplierExternalUserStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: supplierExternalUserQueries.all(),
      });
    },
  });

  const handleToggleStatus = (
    user: SupplierExternalUser,
    nextStatus: SupplierStatus,
  ) => {
    statusMutation.mutate({
      id: user.id,
      sapVendorId: user.sapVendorId,
      status: nextStatus,
    });
  };

  const columns = useMemo(
    () =>
      createSupplierExternalUserColumns({
        onToggleStatus: handleToggleStatus,
        onEdit: (user) => setEditingUser(user),
        togglingUserId: statusMutation.isPending
          ? statusMutation.variables?.id
          : null,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [statusMutation.isPending, statusMutation.variables?.id],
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
    features: supplierExternalUserTableFeatures,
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
        ? SupplierExternalUserSortFieldSchema.safeParse(primarySort.id)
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
      { label: "Total User", value: response.summary.totalUsers },
      { label: "Active", value: response.summary.activeUsers },
      { label: "Inactive", value: response.summary.inactiveUsers },
    ],
    [response.summary],
  );

  const pageTitle = response.supplier?.name ?? "Supplier External Users";

  return (
    <div className="space-y-5">
      <DataTableToolbar className="gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            {pageTitle}
          </h1>
        </div>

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
            placeholder="Search by name, username"
            aria-label="Search external users by name or username"
          />
        </InputGroup>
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
            ? "No external users matched your search criteria."
            : "No external users found for this supplier."
        }
      >
        <DataTablePagination table={table} pageSizeOptions={[10, 20, 50]} />
      </DataTable>

      <SupplierExternalUserEditDialog
        user={editingUser}
        supplierName={response.supplier?.name ?? ""}
        open={Boolean(editingUser)}
        onOpenChange={(open) => {
          if (!open) {
            setEditingUser(null);
          }
        }}
      />
    </div>
  );
}
