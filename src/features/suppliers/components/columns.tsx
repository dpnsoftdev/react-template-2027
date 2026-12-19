import {
  createColumnHelper,
  rowPaginationFeature,
  rowSortingFeature,
  tableFeatures,
} from "@tanstack/react-table";
import { Eye, Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DataTableColumnHeader } from "@/components/ui/data-table";
import { Switch } from "@/components/ui/switch";
import type {
  Supplier,
  SupplierStatus,
} from "@/features/suppliers/schemas/supplierSchemas";
import { cn } from "@/utils/cn";

export const supplierTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
});

const columnHelper = createColumnHelper<
  typeof supplierTableFeatures,
  Supplier
>();

export interface SupplierColumnHandlers {
  onToggleStatus: (supplier: Supplier, nextStatus: SupplierStatus) => void;
  onView?: (supplier: Supplier) => void;
  onEdit?: (supplier: Supplier) => void;
  togglingSupplierId?: string | null;
}

export function createSupplierColumns({
  onToggleStatus,
  onView,
  onEdit,
  togglingSupplierId,
}: SupplierColumnHandlers) {
  return columnHelper.columns([
    columnHelper.accessor("id", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Supplier ID" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              "font-semibold tabular-nums",
              isInactive ? "text-muted-foreground/60" : "text-foreground",
            )}
          >
            {getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("name", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Supplier Name" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              isInactive ? "text-muted-foreground/60" : "text-body",
            )}
          >
            {getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("vat", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Tax code" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              "font-semibold tabular-nums",
              isInactive ? "text-muted-foreground/60" : "text-foreground",
            )}
          >
            {getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("manufacturingLocation", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Manufacturing Location" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              isInactive ? "text-muted-foreground/60" : "text-body",
            )}
          >
            {getValue() ?? "—"}
          </span>
        );
      },
    }),
    columnHelper.accessor("region", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Region" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              isInactive ? "text-muted-foreground/60" : "text-body",
            )}
          >
            {getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("representative", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Representative" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              isInactive ? "text-muted-foreground/60" : "text-body",
            )}
          >
            {getValue() ?? "—"}
          </span>
        );
      },
    }),
    columnHelper.accessor("lastModifiedTime", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last Modified Time" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              "tabular-nums",
              isInactive ? "text-muted-foreground/60" : "text-body",
            )}
          >
            {getValue() ?? "—"}
          </span>
        );
      },
    }),
    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        const supplier = row.original;
        const isActive = supplier.status === "ACTIVE";
        const isPending = togglingSupplierId === supplier.id;

        return (
          <Switch
            size="md"
            checked={isActive}
            disabled={isPending}
            aria-label={`Toggle status for ${supplier.name}`}
            onCheckedChange={(checked) => {
              onToggleStatus(supplier, checked ? "ACTIVE" : "INACTIVE");
            }}
          />
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Action" align="right" />
      ),
      enableSorting: false,
      cell: ({ row }) => {
        const supplier = row.original;
        return (
          <div className="flex items-center justify-end gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`View ${supplier.name}`}
              onClick={() => onView?.(supplier)}
            >
              <Eye className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`Edit ${supplier.name}`}
              onClick={() => onEdit?.(supplier)}
            >
              <Pencil className="size-4" aria-hidden="true" />
            </Button>
          </div>
        );
      },
    }),
  ]);
}
