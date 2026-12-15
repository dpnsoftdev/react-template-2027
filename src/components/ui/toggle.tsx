import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const toggleVariants = cva(
  [
    "group/toggle inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors outline-none select-none",
    "focus-visible:z-20 focus-visible:border-ring focus-visible:shadow-[var(--shadow-focus-ring)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground data-pressed:bg-accent data-pressed:text-accent-foreground",
        outline:
          "border border-input bg-background text-foreground shadow-2xs hover:bg-accent hover:text-accent-foreground data-pressed:bg-accent data-pressed:text-accent-foreground",
        primary:
          "border border-input bg-background text-foreground shadow-2xs hover:bg-accent hover:text-accent-foreground data-pressed:border-utility-evergreen-border data-pressed:bg-primary-subtle data-pressed:text-primary-subtle-foreground data-pressed:hover:bg-primary-subtle",
      },
      size: {
        sm: "h-8 min-w-8 px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-9 min-w-9 px-3 text-sm",
        lg: "h-10 min-w-10 px-3.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type ToggleProps<Value extends string = string> = TogglePrimitive.Props<Value> &
  VariantProps<typeof toggleVariants>;

function Toggle<Value extends string = string>({
  className,
  variant = "default",
  size = "md",
  ...props
}: ToggleProps<Value>) {
  const baseClassName = toggleVariants({ variant, size });

  return (
    <TogglePrimitive
      data-slot="toggle"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

export {
  Toggle,
  // eslint-disable-next-line react-refresh/only-export-components
  toggleVariants,
  type ToggleProps,
};
