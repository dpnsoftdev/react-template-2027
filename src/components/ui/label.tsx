import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

type LabelProps = ComponentProps<"label"> & {
  required?: boolean;
  disabled?: boolean;
};

function Label({
  className,
  children,
  required = false,
  disabled = false,
  ...props
}: LabelProps) {
  return (
    <label
      data-slot="label"
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "inline-flex w-fit items-center text-sm font-medium text-foreground select-none",
        "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground data-disabled:opacity-60",
        "group-data-disabled/field:cursor-not-allowed group-data-disabled/field:text-disabled-foreground group-data-disabled/field:opacity-60",
        "peer-disabled:cursor-not-allowed peer-disabled:text-disabled-foreground peer-disabled:opacity-60",
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-0.5 text-destructive" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}

export { Label, type LabelProps };
