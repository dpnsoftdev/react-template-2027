import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";

import { cn } from "@/utils/cn";

type CheckboxProps = CheckboxPrimitive.Root.Props;

function Checkbox({ className, ...props }: CheckboxProps) {
  const baseClassName = [
    "peer relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-input bg-background shadow-2xs transition-colors outline-none",
    "after:absolute after:-inset-2",
    "hover:border-ring/60",
    "focus-visible:border-ring focus-visible:shadow-[var(--shadow-focus-ring)]",
    "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
    "data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground",
    "aria-invalid:border-destructive aria-invalid:data-checked:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:shadow-[var(--shadow-focus-destructive)]",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "data-disabled:cursor-not-allowed data-disabled:opacity-60 data-disabled:not-data-checked:bg-disabled",
  ];

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <Check className="size-3 stroke-[2.5]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox, type CheckboxProps };
