import { useTable } from "@tanstack/react-table";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupIcon } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  orderColumns,
  orderTableFeatures,
} from "@/features/orders/components/columns";
import type {
  Order,
  OrderFilters,
  OrderStatus,
} from "@/features/orders/schemas/orderSchemas";

export interface OrderTableProps {
  data: Order[];
  total: number;
  filters: OrderFilters;
  onFiltersChange: (next: Partial<OrderFilters>) => void;
}

type StatusFilterValue = OrderStatus | "all";

const STATUS_OPTIONS: ReadonlyArray<{
  value: StatusFilterValue;
  label: string;
}> = [
  { value: "all", label: "All Statuses" },
  { value: "pending", label: "Pending" },
  { value: "in_transit", label: "In Transit" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

export function OrderTable({
  data,
  total,
  filters,
  onFiltersChange,
}: OrderTableProps) {
  const table = useTable({
    features: orderTableFeatures,
    columns: orderColumns,
    data,
  });

  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize));
  const rows = table.getRowModel().rows;
  const activeStatus: StatusFilterValue = filters.status ?? "all";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4">
        <InputGroup className="min-w-60 max-w-sm flex-1">
          <InputGroupIcon>
            <Search aria-hidden="true" />
          </InputGroupIcon>
          <Input
            type="search"
            value={filters.search ?? ""}
            onChange={(event) =>
              onFiltersChange({
                search: event.target.value || undefined,
                page: 1,
              })
            }
            placeholder="Search tracking #, customer, destination..."
          />
        </InputGroup>

        <ToggleGroup<StatusFilterValue>
          type="single"
          variant="primary"
          size="sm"
          spacing="spaced"
          value={[activeStatus]}
          onValueChange={(nextValues) => {
            const selected = nextValues[0];
            onFiltersChange({
              status: !selected || selected === "all" ? undefined : selected,
              page: 1,
            });
          }}
          className="flex-wrap"
        >
          {STATUS_OPTIONS.map((option) => (
            <ToggleGroupItem key={option.value} value={option.value}>
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="whitespace-nowrap px-4 py-3">
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-border text-sm text-body">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={orderColumns.length}
                  className="px-4 py-12 text-center text-muted-foreground"
                >
                  No orders matched your current filters.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-muted/50"
                >
                  {row.getAllCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-4 py-3.5"
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{rows.length}</strong> of{" "}
          <strong className="text-foreground">{total}</strong> orders
        </span>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={filters.page <= 1}
            onClick={() =>
              onFiltersChange({ page: Math.max(1, filters.page - 1) })
            }
          >
            Previous
          </Button>
          <span className="tabular-nums text-foreground">
            Page {filters.page} of {totalPages}
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={filters.page >= totalPages}
            onClick={() =>
              onFiltersChange({ page: Math.min(totalPages, filters.page + 1) })
            }
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
