import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

type TextareaProps = ComponentProps<"textarea">;

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-2xs transition-colors",
        "placeholder:text-placeholder",
        "focus-visible:border-ring focus-visible:shadow-[var(--shadow-focus-ring)] focus-visible:outline-none",
        "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:shadow-[var(--shadow-focus-destructive)]",
        "disabled:cursor-not-allowed disabled:bg-disabled disabled:text-disabled-foreground disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea, type TextareaProps };
