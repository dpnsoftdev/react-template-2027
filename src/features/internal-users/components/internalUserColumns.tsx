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
  InternalUser,
  InternalUserStatus,
} from "@/features/internal-users/schemas/internalUserSchemas";
import { cn } from "@/utils/cn";

export const internalUserTableFeatures = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
});

const columnHelper = createColumnHelper<
  typeof internalUserTableFeatures,
  InternalUser
>();

export interface InternalUserColumnHandlers {
  onToggleStatus: (
    user: InternalUser,
    nextStatus: InternalUserStatus,
  ) => void;
  onView?: (user: InternalUser) => void;
  onEdit?: (user: InternalUser) => void;
  togglingUserId?: string | null;
}

export function createInternalUserColumns({
  onToggleStatus,
  onView,
  onEdit,
  togglingUserId,
}: InternalUserColumnHandlers) {
  return columnHelper.columns([
    columnHelper.accessor("sso", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="SSO" />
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
    columnHelper.accessor("lastName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Last Name" />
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
    columnHelper.accessor("firstName", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="First Name" />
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
    columnHelper.accessor("site", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Site" />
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
    columnHelper.accessor("label", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Label" />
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
            aria-label={`Toggle status for ${user.firstName} ${user.lastName}`}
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
        const fullName = `${user.firstName} ${user.lastName}`;
        return (
          <div className="flex items-center justify-end gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`View ${fullName}`}
              onClick={() => onView?.(user)}
            >
              <Eye className="size-4" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="size-7 text-muted-foreground hover:text-foreground"
              aria-label={`Edit ${fullName}`}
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
