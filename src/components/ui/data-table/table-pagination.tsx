import { useState, type KeyboardEvent } from "react";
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
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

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

type PaginationItem = number | "ellipsis-start" | "ellipsis-end";

function getPaginationItems(
  currentPage: number,
  pageCount: number,
): ReadonlyArray<PaginationItem> {
  if (pageCount <= 0) {
    return [];
  }

  if (pageCount <= 5) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  if (currentPage <= 1) {
    return [1, 2, "ellipsis-end", pageCount];
  }

  if (currentPage === 2) {
    return [1, 2, 3, "ellipsis-end", pageCount];
  }

  if (currentPage === 3) {
    return [1, 2, 3, 4, "ellipsis-end", pageCount];
  }

  if (currentPage >= pageCount) {
    return [1, "ellipsis-start", pageCount - 1, pageCount];
  }

  if (currentPage === pageCount - 1) {
    return [1, "ellipsis-start", pageCount - 2, pageCount - 1, pageCount];
  }

  if (currentPage === pageCount - 2) {
    return [
      1,
      "ellipsis-start",
      pageCount - 3,
      pageCount - 2,
      pageCount - 1,
      pageCount,
    ];
  }

  return [
    1,
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    pageCount,
  ];
}

type PageNumberInputProps = {
  currentPage: number;
  pageCount: number;
  onPageChange: (pageIndex: number) => void;
};

function PageNumberInput({
  currentPage,
  pageCount,
  onPageChange,
}: PageNumberInputProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const isDisabled = pageCount <= 1;
  const displayValue = isEditing ? draft : String(currentPage);

  const commitDraft = () => {
    const parsed = Number.parseInt(draft, 10);
    setIsEditing(false);

    if (Number.isNaN(parsed) || pageCount <= 0) {
      return;
    }

    const clamped = Math.min(Math.max(parsed, 1), pageCount);
    if (clamped !== currentPage) {
      onPageChange(clamped - 1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitDraft();
      event.currentTarget.blur();
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsEditing(false);
      event.currentTarget.blur();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (currentPage < pageCount) {
        setIsEditing(false);
        onPageChange(currentPage);
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (currentPage > 1) {
        setIsEditing(false);
        onPageChange(currentPage - 2);
      }
    }
  };

  return (
    <div
      data-slot="data-table-pagination-page-input"
      className={cn(
        "inline-flex h-8 w-16 items-center overflow-hidden rounded-md border border-input bg-background shadow-2xs transition-colors",
        "focus-within:border-ring focus-within:shadow-[var(--shadow-focus-ring)]",
        isDisabled && "bg-disabled opacity-60",
      )}
    >
      <input
        type="text"
        inputMode="numeric"
        aria-label="Current page"
        value={displayValue}
        disabled={isDisabled}
        onFocus={() => {
          setDraft(String(currentPage));
          setIsEditing(true);
        }}
        onChange={(event) => {
          setDraft(event.target.value.replace(/[^0-9]/g, ""));
        }}
        onBlur={commitDraft}
        onKeyDown={handleKeyDown}
        className="h-full w-full min-w-0 bg-transparent pl-2.5 pr-1 text-sm text-foreground tabular-nums outline-none disabled:cursor-not-allowed disabled:text-disabled-foreground"
      />
      <div className="flex shrink-0 flex-col items-center justify-center pr-1.5">
        <button
          type="button"
          tabIndex={-1}
          aria-label="Next page"
          disabled={isDisabled || currentPage >= pageCount}
          onClick={() => onPageChange(currentPage)}
          className="inline-flex h-3 w-3.5 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronUp className="size-3" />
        </button>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Previous page"
          disabled={isDisabled || currentPage <= 1}
          onClick={() => onPageChange(currentPage - 2)}
          className="inline-flex h-3 w-3.5 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronDown className="size-3" />
        </button>
      </div>
    </div>
  );
}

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
          totalRows === 0 ? 0 : Math.min((pageIndex + 1) * pageSize, totalRows);

        const resolvedOptions = pageSizeOptions.includes(pageSize)
          ? pageSizeOptions
          : [...pageSizeOptions, pageSize].sort((a, b) => a - b);

        const paginationItems = getPaginationItems(currentPage, pageCount);
        const itemLabel = totalRows === 1 ? "item" : "items";

        return (
          <div
            data-slot="data-table-pagination"
            className={cn(
              "flex flex-wrap items-center justify-between gap-4 border-t border-border bg-card px-4 py-2.5 text-sm text-body tabular-nums",
              className,
            )}
          >
            {/* Left section: Item per page, selector, and item range */}
            <div
              data-slot="data-table-pagination-info"
              className="flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-body">Item per page</span>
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
                    aria-label="Item per page"
                    className="w-18 text-sm text-muted-foreground tabular-nums"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent side="top" align="start" className="min-w-20">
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

              <span className="text-body">
                {totalRows > 0
                  ? `${rangeStart} - ${rangeEnd} of ${totalRows} ${itemLabel}`
                  : "0 of 0 items"}
              </span>

              {showSelectedCount &&
                (rowSelectionAtom ? (
                  <table.Subscribe source={rowSelectionAtom}>
                    {(rowSelection) => {
                      const selectedCount =
                        Object.values(rowSelection).filter(Boolean).length;
                      return (
                        <span className="text-xs text-muted-foreground">
                          ({selectedCount} selected)
                        </span>
                      );
                    }}
                  </table.Subscribe>
                ) : (
                  <span className="text-xs text-muted-foreground">
                    (0 selected)
                  </span>
                ))}
            </div>

            {/* Right section: Showing page jumper and segmented page navigation */}
            <div
              data-slot="data-table-pagination-controls"
              className="flex flex-wrap items-center gap-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-body">Showing page</span>
                <PageNumberInput
                  currentPage={currentPage}
                  pageCount={pageCount}
                  onPageChange={(nextPageIndex) =>
                    table.setPageIndex(nextPageIndex)
                  }
                />
                <span className="text-body">of {pageCount}</span>
              </div>

              <nav
                aria-label="Pagination"
                data-slot="data-table-pagination-nav"
                className="inline-flex items-center divide-x divide-input overflow-hidden rounded-md border border-input bg-background shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                  aria-label="Go to previous page"
                  className="inline-flex h-8 min-w-8 cursor-pointer items-center justify-center px-2 text-body transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="size-4" />
                </button>

                {paginationItems.map((item) => {
                  if (item === "ellipsis-start" || item === "ellipsis-end") {
                    return (
                      <span
                        key={item}
                        aria-hidden="true"
                        className="inline-flex h-8 min-w-8 items-center justify-center px-2 text-sm text-muted-foreground select-none"
                      >
                        ...
                      </span>
                    );
                  }

                  const isActive = item === currentPage;

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => table.setPageIndex(item - 1)}
                      aria-label={`Go to page ${item}`}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex h-8 min-w-8 cursor-pointer items-center justify-center px-2.5 text-sm tabular-nums transition-colors focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                        isActive
                          ? "bg-primary-subtle font-medium text-primary-subtle-foreground"
                          : "text-foreground hover:bg-accent hover:text-accent-foreground",
                      )}
                    >
                      {item}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                  aria-label="Go to next page"
                  className="inline-flex h-8 min-w-8 cursor-pointer items-center justify-center px-2 text-body transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowRight className="size-4" />
                </button>
              </nav>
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
