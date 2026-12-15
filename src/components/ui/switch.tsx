import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const switchVariants = cva(
  [
    "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent p-0.5 transition-colors outline-none",
    "after:absolute after:-inset-2",
    "data-checked:bg-primary data-unchecked:bg-input",
    "focus-visible:shadow-[var(--shadow-focus-ring)]",
    "aria-invalid:shadow-[var(--shadow-focus-destructive)]",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ],
  {
    variants: {
      size: {
        sm: "h-4 w-7",
        md: "h-5 w-9",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type SwitchProps = SwitchPrimitive.Root.Props &
  VariantProps<typeof switchVariants>;

function Switch({ className, size = "md", ...props }: SwitchProps) {
  const baseClassName = switchVariants({ size });

  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size ?? "md"}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full bg-background shadow-xs ring-0 transition-transform",
          "dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground",
          "data-unchecked:translate-x-0",
          "group-data-[size=md]/switch:size-4 group-data-[size=md]/switch:data-checked:translate-x-4",
          "group-data-[size=sm]/switch:size-3 group-data-[size=sm]/switch:data-checked:translate-x-3",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export {
  Switch,
  // eslint-disable-next-line react-refresh/only-export-components
  switchVariants,
  type SwitchProps,
};
