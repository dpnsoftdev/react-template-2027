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
import type { SupplierExternalUser } from "@/features/suppliers/schemas/supplierExternalUserSchemas";
import type { SupplierStatus } from "@/features/suppliers/schemas/supplierSchemas";
import { cn } from "@/utils/cn";

export const supplierExternalUserTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
});

const columnHelper = createColumnHelper<
  typeof supplierExternalUserTableFeatures,
  SupplierExternalUser
>();

export interface SupplierExternalUserColumnHandlers {
  onToggleStatus: (
    user: SupplierExternalUser,
    nextStatus: SupplierStatus,
  ) => void;
  onView?: (user: SupplierExternalUser) => void;
  onEdit?: (user: SupplierExternalUser) => void;
  togglingUserId?: string | null;
}

export function createSupplierExternalUserColumns({
  onToggleStatus,
  onView,
  onEdit,
  togglingUserId,
}: SupplierExternalUserColumnHandlers) {
  return columnHelper.columns([
    columnHelper.accessor("username", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Username" />
      ),
      cell: ({ row, getValue }) => {
        const isInactive = row.original.status === "INACTIVE";
        return (
          <span
            className={cn(
              "font-semibold",
              isInactive ? "text-muted-foreground/60" : "text-foreground",
            )}
          >
            {getValue()}
          </span>
        );
      },
    }),
    columnHelper.accessor("email", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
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
    columnHelper.accessor("department", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Department" />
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
    columnHelper.accessor("requestedBy", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Requested By" />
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
    columnHelper.accessor("lastLoginTime", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last Login Time" />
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
        const user = row.original;
        const isActive = user.status === "ACTIVE";
        const isPending = togglingUserId === user.id;

        return (
          <Switch
            size="md"
            checked={isActive}
            disabled={isPending}
            aria-label={`Toggle status for ${user.username}`}
            onCheckedChange={(checked) => {
              onToggleStatus(user, checked ? "ACTIVE" : "INACTIVE");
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
        const user = row.original;
        return (
          <div className="flex items-center justify-end gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`View ${user.username}`}
              onClick={() => onView?.(user)}
            >
              <Eye className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`Edit ${user.username}`}
              onClick={() => onEdit?.(user)}
            >
              <Pencil className="size-4" aria-hidden="true" />
            </Button>
          </div>
        );
      },
    }),
  ]);
}
