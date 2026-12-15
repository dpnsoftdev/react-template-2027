import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const inputVariants = cva(
  [
    "w-full min-w-0 rounded-md border border-input bg-background text-foreground shadow-2xs transition-colors",
    "placeholder:text-placeholder",
    "file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    "focus-visible:border-ring focus-visible:shadow-[var(--shadow-focus-ring)] focus-visible:outline-none",
    "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:shadow-[var(--shadow-focus-destructive)]",
    "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground disabled:opacity-60",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-2.5 text-xs",
        md: "h-9 px-3 text-sm",
        lg: "h-10 px-3.5 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type InputProps = Omit<InputPrimitive.Props, "size"> &
  VariantProps<typeof inputVariants>;

function Input({ className, size = "md", ...props }: InputProps) {
  const baseClassName = inputVariants({ size });

  return (
    <InputPrimitive
      data-slot="input"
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

// eslint-disable-next-line react-refresh/only-export-components
export { Input, inputVariants, type InputProps };
