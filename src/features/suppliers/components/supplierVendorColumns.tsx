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
  onToggleDelayFocus: (supplier: Supplier, nextDelayFocus: boolean) => void;
  onToggleStatus: (supplier: Supplier, nextStatus: SupplierStatus) => void;
  onView?: (supplier: Supplier) => void;
  onEdit?: (supplier: Supplier) => void;
  togglingDelayFocusSupplierId?: string | null;
  togglingSupplierId?: string | null;
}

export function createSupplierColumns({
  onToggleDelayFocus,
  onToggleStatus,
  onView,
  onEdit,
  togglingDelayFocusSupplierId,
  togglingSupplierId,
}: SupplierColumnHandlers) {
  return columnHelper.columns([
    columnHelper.accessor("sapVendorId", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="SAP Vendor ID" />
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
    columnHelper.accessor("country", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Country" />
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
    columnHelper.accessor("commodityTier1", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Commodity Tier 1" />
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
    columnHelper.accessor("commodityTier2", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Commodity Tier 2" />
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
    columnHelper.accessor("lastLogin", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last Login" />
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
    columnHelper.accessor("delayFocus", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Delay Focus" />
      ),
      cell: ({ row }) => {
        const supplier = row.original;
        const isPending = togglingDelayFocusSupplierId === supplier.id;

        return (
          <Switch
            size="md"
            checked={supplier.delayFocus}
            disabled={isPending}
            aria-label={`Toggle delay focus for ${supplier.name}`}
            onCheckedChange={(checked) => {
              onToggleDelayFocus(supplier, checked);
            }}
          />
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
