import type {
  Column,
  RowData,
  SortDirection,
  TableFeatures,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface SortableColumnLike {
  getCanSort: () => boolean;
  getIsSorted: () => false | SortDirection;
  getToggleSortingHandler: () => undefined | ((event: unknown) => void);
}

function isSortableColumn(column: object): column is SortableColumnLike {
  return (
    "getCanSort" in column &&
    typeof column.getCanSort === "function" &&
    "getIsSorted" in column &&
    typeof column.getIsSorted === "function" &&
    "getToggleSortingHandler" in column &&
    typeof column.getToggleSortingHandler === "function"
  );
}

type DataTableColumnHeaderProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue = unknown,
> = {
  column: Column<TFeatures, TData, TValue>;
  title: string;
  align?: "left" | "right";
  className?: string;
};

function DataTableColumnHeader<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue = unknown,
>({
  column,
  title,
  align = "left",
  className,
}: DataTableColumnHeaderProps<TFeatures, TData, TValue>) {
  if (!isSortableColumn(column) || !column.getCanSort()) {
    return (
      <div
        data-slot="data-table-column-header"
        className={cn(
          "flex items-center text-xs font-medium text-muted-foreground",
          align === "right" && "justify-end",
          className,
        )}
      >
        <span>{title}</span>
      </div>
    );
  }

  const sorted = column.getIsSorted();
  const toggleSortingHandler = column.getToggleSortingHandler();

  const sortIcon =
    sorted === "asc" ? (
      <ArrowUp className="size-3.5 text-foreground" aria-hidden="true" />
    ) : sorted === "desc" ? (
      <ArrowDown className="size-3.5 text-foreground" aria-hidden="true" />
    ) : (
      <ArrowUpDown
        className="size-3.5 text-muted-foreground/70 transition-colors group-hover/sort:text-foreground"
        aria-hidden="true"
      />
    );

  return (
    <div
      data-slot="data-table-column-header"
      className={cn(
        "flex items-center",
        align === "right" && "justify-end",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={toggleSortingHandler}
        className={cn(
          "group/sort -mx-2 h-8 gap-1.5 px-2 text-xs font-medium text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
          sorted && "text-foreground",
        )}
      >
        {align === "right" && sortIcon}
        <span>{title}</span>
        {align === "left" && sortIcon}
      </Button>
    </div>
  );
}

export { DataTableColumnHeader, type DataTableColumnHeaderProps };
