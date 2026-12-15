import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

type TableProps = ComponentProps<"table"> & {
  containerClassName?: string;
};

function Table({ className, containerClassName, ...props }: TableProps) {
  return (
    <div
      data-slot="table-container"
      className={cn(
        "relative w-full overflow-x-auto rounded-md border border-border bg-card",
        containerClassName,
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom border-collapse text-sm", className)}
        {...props}
      />
    </div>
  );
}

type TableHeaderProps = ComponentProps<"thead">;

function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        "bg-muted [&_tr]:h-12 [&_tr]:border-b [&_tr]:border-border [&_tr]:hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

type TableBodyProps = ComponentProps<"tbody">;

function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("bg-card [&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

type TableFooterProps = ComponentProps<"tfoot">;

function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t border-border bg-muted font-medium text-foreground [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    />
  );
}

type TableRowProps = ComponentProps<"tr">;

function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "h-[42px] min-h-[42px] border-b border-border transition-colors hover:bg-muted data-[state=selected]:bg-primary-subtle data-[state=selected]:hover:bg-primary-subtle",
        className,
      )}
      {...props}
    />
  );
}

type TableHeadProps = ComponentProps<"th">;

function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "relative h-12 px-4 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring",
        "not-last:after:pointer-events-none not-last:after:absolute not-last:after:top-1/2 not-last:after:right-0 not-last:after:h-4 not-last:after:w-px not-last:after:-translate-y-1/2 not-last:after:bg-border",
        "[&:has([role=checkbox])]:w-12 [&_[role=checkbox]]:align-middle",
        className,
      )}
      {...props}
    />
  );
}

type TableCellProps = ComponentProps<"td">;

function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-4 py-2 align-middle text-sm text-body whitespace-nowrap",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-ring",
        "[&:has([role=checkbox])]:w-12 [&_[role=checkbox]]:align-middle",
        className,
      )}
      {...props}
    />
  );
}

type TableCaptionProps = ComponentProps<"caption">;

function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-3 text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableBodyProps,
  type TableCaptionProps,
  type TableCellProps,
  type TableFooterProps,
  type TableHeadProps,
  type TableHeaderProps,
  type TableProps,
  type TableRowProps,
};
