import { useId } from "react";

import { Checkbox, type CheckboxProps } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/utils/cn";

import { getFieldErrorMessage, useFieldContext } from "./form-context";

export interface CheckboxFieldProps
  extends Omit<
    CheckboxProps,
    "name" | "checked" | "defaultChecked" | "onCheckedChange" | "onBlur"
  > {
  label: string;
  description?: string;
  required?: boolean;
  fieldClassName?: string;
}

export function CheckboxField({
  id: idProp,
  label,
  description,
  required = false,
  disabled,
  className,
  fieldClassName,
  ...checkboxProps
}: CheckboxFieldProps) {
  const generatedId = useId();
  const checkboxId = idProp ?? generatedId;
  const field = useFieldContext<boolean>();

  const showError =
    field.state.meta.isTouched || field.form.state.submissionAttempts > 0;
  const errorMessage = showError
    ? getFieldErrorMessage(field.state.meta.errors)
    : undefined;
  const isInvalid = Boolean(errorMessage);

  return (
    <Field invalid={isInvalid} disabled={disabled} className={fieldClassName}>
      <div className="flex items-start gap-2.5">
        <Checkbox
          id={checkboxId}
          name={field.name}
          checked={Boolean(field.state.value)}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          onCheckedChange={(checked) => field.handleChange(checked)}
          onBlur={field.handleBlur}
          className={
            typeof className === "function"
              ? (state) => cn("mt-0.5", className(state))
              : cn("mt-0.5", className)
          }
          {...checkboxProps}
        />
        <div className="flex flex-col gap-1">
          <FieldLabel
            htmlFor={checkboxId}
            required={required}
            className="leading-snug"
          >
            {label}
          </FieldLabel>
          {description && <FieldDescription>{description}</FieldDescription>}
        </div>
      </div>
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
