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
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  supplierQueries,
  updateSupplierDelayFocus,
  updateSupplierStatus,
} from "@/features/suppliers/api/supplierQueries";
import { SupplierEditDialog } from "@/features/suppliers/components/SupplierEditDialog";
import {
  createSupplierColumns,
  supplierTableFeatures,
} from "@/features/suppliers/components/supplierVendorColumns";
import {
  SupplierSortFieldSchema,
  type Supplier,
  type SupplierFilters,
  type SupplierListResponse,
  type SupplierStatus,
} from "@/features/suppliers/schemas/supplierSchemas";

export interface SupplierManagementViewProps {
  response: SupplierListResponse;
  filters: SupplierFilters;
  onFiltersChange: (next: Partial<SupplierFilters>) => void;
  onRowClick?: (supplier: Supplier) => void;
}

interface KpiCardItem {
  label: string;
  value: number;
}

export function SupplierManagementView({
  response,
  filters,
  onFiltersChange,
  onRowClick,
}: SupplierManagementViewProps) {
  const queryClient = useQueryClient();
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);

  const statusMutation = useMutation({
    mutationFn: updateSupplierStatus,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: supplierQueries.all(),
      });
    },
  });

  const delayFocusMutation = useMutation({
    mutationFn: updateSupplierDelayFocus,
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: supplierQueries.all(),
      });
    },
  });

  const handleToggleDelayFocus = (
    supplier: Supplier,
    nextDelayFocus: boolean,
  ) => {
    delayFocusMutation.mutate({ id: supplier.id, delayFocus: nextDelayFocus });
  };

  const handleToggleStatus = (
    supplier: Supplier,
    nextStatus: SupplierStatus,
  ) => {
    statusMutation.mutate({ id: supplier.id, status: nextStatus });
  };

  const columns = useMemo(
    () =>
      createSupplierColumns({
        onToggleDelayFocus: handleToggleDelayFocus,
        onToggleStatus: handleToggleStatus,
        onView: onRowClick,
        onEdit: (supplier) => setEditingSupplier(supplier),
        togglingDelayFocusSupplierId: delayFocusMutation.isPending
          ? delayFocusMutation.variables?.id
          : null,
        togglingSupplierId: statusMutation.isPending
          ? statusMutation.variables?.id
          : null,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      delayFocusMutation.isPending,
      delayFocusMutation.variables?.id,
      onRowClick,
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
    features: supplierTableFeatures,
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
        ? SupplierSortFieldSchema.safeParse(primarySort.id)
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

  const kpiCards = useMemo<readonly KpiCardItem[]>(() => {
    if (response.summary) {
      return [
        { label: "Total Suppliers", value: response.summary.totalSuppliers },
        { label: "Active", value: response.summary.activeSuppliers },
        { label: "Inactive", value: response.summary.inactiveSuppliers },
        {
          label: "Total Active Supplier User",
          value: response.summary.totalSupplierUsers,
        },
      ];
    }

    const activeCount = response.data.filter(
      (supplier) => supplier.status === "ACTIVE",
    ).length;
    const inactiveCount = response.data.length - activeCount;
    const totalUsers = response.data.reduce(
      (sum, supplier) => sum + (supplier.userCount ?? 0),
      0,
    );

    return [
      { label: "Total Suppliers", value: response.pagination.total },
      { label: "Active", value: activeCount },
      { label: "Inactive", value: inactiveCount },
      { label: "Total Supplier User", value: totalUsers },
    ];
  }, [response]);

  return (
    <div className="space-y-5">
      <DataTableToolbar className="gap-4">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Supplier Management
        </h1>

        <div className="flex flex-wrap items-center gap-4">
          <Label
            htmlFor="exceptional-supplier-filter"
            className="cursor-pointer gap-2"
          >
            <Switch
              id="exceptional-supplier-filter"
              size="md"
              checked={Boolean(filters.exceptionalSupplier)}
              onCheckedChange={(checked) => {
                onFiltersChange({
                  exceptionalSupplier: checked ? true : undefined,
                  page: 1,
                });
              }}
            />
            <span>Exceptional Supplier</span>
          </Label>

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
              placeholder="Search by name, Code"
              aria-label="Search suppliers by name or code"
            />
          </InputGroup>
        </div>
      </DataTableToolbar>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        onRowClick={onRowClick}
        emptyState="No suppliers matched your search criteria."
      >
        <DataTablePagination table={table} pageSizeOptions={[10, 20, 50]} />
      </DataTable>

      <SupplierEditDialog
        supplier={editingSupplier}
        open={Boolean(editingSupplier)}
        onOpenChange={(open) => {
          if (!open) {
            setEditingSupplier(null);
          }
        }}
      />
    </div>
  );
}
