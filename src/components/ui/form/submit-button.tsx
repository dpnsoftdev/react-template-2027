import type { ComponentProps } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useFormContext } from "./form-context";

export interface SubmitButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "type"
> {
  loadingText?: string;
}

export function SubmitButton({
  children,
  loadingText,
  disabled,
  ...props
}: SubmitButtonProps) {
  const form = useFormContext();

  return (
    <form.Subscribe
      selector={(state) => [state.canSubmit, state.isSubmitting] as const}
    >
      {([canSubmit, isSubmitting]) => (
        <Button
          type="submit"
          disabled={disabled || !canSubmit || isSubmitting}
          aria-busy={isSubmitting || undefined}
          {...props}
        >
          {isSubmitting && (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          )}
          {isSubmitting && loadingText ? loadingText : children}
        </Button>
      )}
    </form.Subscribe>
  );
}
