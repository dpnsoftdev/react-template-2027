import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

type DataTableToolbarProps = ComponentProps<"div">;

function DataTableToolbar({ className, ...props }: DataTableToolbarProps) {
  return (
    <div
      data-slot="data-table-toolbar"
      className={cn("flex flex-wrap items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export { DataTableToolbar, type DataTableToolbarProps };
