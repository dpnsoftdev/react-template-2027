import type {
  PaginationState,
  ReactTable,
  RowData,
  RowSelectionState,
  SubscribeSource,
  Table_RowPagination,
  TableFeature,
  TableFeatures,
  TableState,
} from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/utils/cn";

type PaginatedTableFeatures = TableFeatures & {
  rowPaginationFeature: TableFeature;
};

type PaginatedTableInstance<
  TFeatures extends PaginatedTableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
> = ReactTable<TFeatures, TData, TSelected> &
  Table_RowPagination<TFeatures, TData> & {
    readonly atoms: {
      readonly pagination: SubscribeSource<PaginationState>;
      readonly rowSelection?: SubscribeSource<RowSelectionState>;
    };
  };

type DataTablePaginationProps<
  TFeatures extends PaginatedTableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
> = {
  table: PaginatedTableInstance<TFeatures, TData, TSelected>;
  pageSizeOptions?: ReadonlyArray<number>;
  showSelectedCount?: boolean;
  className?: string;
};

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

function DataTablePagination<
  TFeatures extends PaginatedTableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
>({
  table,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  showSelectedCount = false,
  className,
}: DataTablePaginationProps<TFeatures, TData, TSelected>) {
  const rowSelectionAtom = table.atoms.rowSelection;

  return (
    <table.Subscribe source={table.atoms.pagination}>
      {(pagination) => {
        const { pageIndex, pageSize } = pagination;
        const totalRows = table.getRowCount();
        const pageCount = Math.max(0, table.getPageCount());
        const currentPage = pageCount > 0 ? pageIndex + 1 : 0;
        const rangeStart = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
        const rangeEnd =
          totalRows === 0
            ? 0
            : Math.min((pageIndex + 1) * pageSize, totalRows);

        const resolvedOptions = pageSizeOptions.includes(pageSize)
          ? pageSizeOptions
          : [...pageSizeOptions, pageSize].sort((a, b) => a - b);

        return (
          <div
            data-slot="data-table-pagination"
            className={cn(
              "flex flex-wrap items-center justify-between gap-4 border-t border-border bg-card px-4 py-2.5 text-sm text-body tabular-nums",
              className,
            )}
          >
            {showSelectedCount &&
              (rowSelectionAtom ? (
                <table.Subscribe source={rowSelectionAtom}>
                  {(rowSelection) => {
                    const selectedCount =
                      Object.values(rowSelection).filter(Boolean).length;
                    return (
                      <div className="text-xs text-muted-foreground">
                        {selectedCount} of {totalRows} row(s) selected
                      </div>
                    );
                  }}
                </table.Subscribe>
              ) : (
                <div className="text-xs text-muted-foreground">
                  0 of {totalRows} row(s) selected
                </div>
              ))}

            <div className="ml-auto flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground">Page Size:</span>
                <Select
                  value={String(pageSize)}
                  onValueChange={(value) => {
                    if (value !== null) {
                      table.setPageSize(Number(value));
                    }
                  }}
                >
                  <SelectTrigger
                    size="sm"
                    aria-label="Page size"
                    className="w-17 tabular-nums"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="top" align="end" className="min-w-20">
                    {resolvedOptions.map((size) => (
                      <SelectItem
                        key={size}
                        value={String(size)}
                        className="tabular-nums"
                      >
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="text-body">
                {totalRows > 0
                  ? `${rangeStart} to ${rangeEnd} of ${totalRows}`
                  : "0 of 0"}
              </div>

              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="size-7"
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to first page"
                >
                  <ChevronsLeft className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="size-7"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to previous page"
                >
                  <ChevronLeft className="size-3.5" />
                </Button>

                <span className="px-1.5 text-body">
                  Page {currentPage} of {pageCount}
                </span>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="size-7"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label="Go to next page"
                >
                  <ChevronRight className="size-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  className="size-7"
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanLastPage()}
                  aria-label="Go to last page"
                >
                  <ChevronsRight className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>
        );
      }}
    </table.Subscribe>
  );
}

export {
  DataTablePagination,
  type DataTablePaginationProps,
  type PaginatedTableFeatures,
  type PaginatedTableInstance,
};
