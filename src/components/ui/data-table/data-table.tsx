import type { MouseEvent, ReactNode } from "react";
import type {
  Cell,
  ReactTable,
  Row,
  RowData,
  TableFeatures,
  TableState,
} from "@tanstack/react-table";

import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils/cn";

interface VisibilityTableLike {
  getVisibleLeafColumns: () => ReadonlyArray<unknown>;
}

interface VisibilityRowLike<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  getVisibleCells: () => Array<Cell<TFeatures, TData, unknown>>;
}

interface SelectableRowLike {
  getIsSelected: () => boolean;
}

function hasVisibleLeafColumns(table: object): table is VisibilityTableLike {
  return (
    "getVisibleLeafColumns" in table &&
    typeof table.getVisibleLeafColumns === "function"
  );
}

function hasVisibleCells<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(
  row: Row<TFeatures, TData>,
): row is Row<TFeatures, TData> & VisibilityRowLike<TFeatures, TData> {
  return (
    "getVisibleCells" in row && typeof row.getVisibleCells === "function"
  );
}

function hasRowSelection<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>): row is Row<TFeatures, TData> & SelectableRowLike {
  return "getIsSelected" in row && typeof row.getIsSelected === "function";
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) {
    return false;
  }
  return Boolean(
    target.closest(
      'button, a, input, select, textarea, [role="checkbox"], [role="switch"], [role="button"], [role="menuitem"], [data-slot="checkbox"], [data-slot="switch"]',
    ),
  );
}

type DataTableProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
> = {
  table: ReactTable<TFeatures, TData, TSelected>;
  isLoading?: boolean;
  skeletonRows?: number;
  emptyState?: ReactNode;
  onRowClick?: (row: TData) => void;
  className?: string;
  tableClassName?: string;
  children?: ReactNode;
};

function DataTable<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
>({
  table,
  isLoading = false,
  skeletonRows = 5,
  emptyState,
  onRowClick,
  className,
  tableClassName,
  children,
}: DataTableProps<TFeatures, TData, TSelected>) {
  const columnCount = Math.max(
    1,
    hasVisibleLeafColumns(table)
      ? table.getVisibleLeafColumns().length
      : table.getAllLeafColumns().length,
  );
  const rows = table.getRowModel().rows;

  const handleRowClick = (
    event: MouseEvent<HTMLTableRowElement>,
    original: TData,
  ) => {
    if (!onRowClick || isInteractiveTarget(event.target)) {
      return;
    }
    onRowClick(original);
  };

  return (
    <div
      data-slot="data-table"
      className={cn(
        "overflow-hidden rounded-md border border-border bg-card",
        className,
      )}
    >
      <Table
        containerClassName="rounded-none border-0 bg-transparent"
        className={tableClassName}
      >
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan > 1 ? header.colSpan : undefined}
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: skeletonRows }, (_, rowIndex) => (
              <TableRow
                key={`skeleton-row-${rowIndex}`}
                className="hover:bg-transparent"
              >
                {Array.from({ length: columnCount }, (_, cellIndex) => (
                  <TableCell key={`skeleton-cell-${rowIndex}-${cellIndex}`}>
                    <Skeleton className="h-4 w-full bg-secondary" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : rows.length > 0 ? (
            rows.map((row) => {
              const cells = hasVisibleCells(row)
                ? row.getVisibleCells()
                : row.getAllCells();
              const isSelected = hasRowSelection(row)
                ? row.getIsSelected()
                : false;

              return (
                <TableRow
                  key={row.id}
                  data-state={isSelected ? "selected" : undefined}
                  onClick={
                    onRowClick
                      ? (event) => handleRowClick(event, row.original)
                      : undefined
                  }
                  className={cn(onRowClick && "cursor-pointer")}
                >
                  {cells.map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              );
            })
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                className="h-28 text-center text-sm text-muted-foreground"
              >
                {emptyState ?? "No results found."}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      {children}
    </div>
  );
}

export { DataTable, type DataTableProps };
