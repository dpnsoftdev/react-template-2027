import { useId } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

import { getFieldErrorMessage, useFieldContext } from "./form-context";

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupFieldProps {
  label?: string;
  description?: string;
  options: ReadonlyArray<RadioOption>;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  fieldClassName?: string;
}

export function RadioGroupField({
  label,
  description,
  options,
  required = false,
  disabled,
  className,
  fieldClassName,
}: RadioGroupFieldProps) {
  const groupId = useId();
  const field = useFieldContext<string>();

  const showError =
    field.state.meta.isTouched || field.form.state.submissionAttempts > 0;
  const errorMessage = showError
    ? getFieldErrorMessage(field.state.meta.errors)
    : undefined;
  const isInvalid = Boolean(errorMessage);

  return (
    <Field invalid={isInvalid} disabled={disabled} className={fieldClassName}>
      {label && (
        <FieldLabel nativeLabel={false} render={<span />} required={required}>
          {label}
        </FieldLabel>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      <RadioGroup<string>
        name={field.name}
        value={field.state.value ?? ""}
        disabled={disabled}
        onValueChange={(value) => field.handleChange(value)}
        onBlur={field.handleBlur}
        className={className}
      >
        {options.map((option) => {
          const itemId = `${groupId}-${option.value}`;
          const isOptionDisabled = Boolean(disabled || option.disabled);

          return (
            <div key={option.value} className="flex items-start gap-2.5">
              <RadioGroupItem
                id={itemId}
                value={option.value}
                disabled={isOptionDisabled}
                aria-invalid={isInvalid || undefined}
                className="mt-0.5"
              />
              <div className="flex flex-col gap-0.5">
                <Label
                  htmlFor={itemId}
                  disabled={isOptionDisabled}
                  className="leading-snug"
                >
                  {option.label}
                </Label>
                {option.description && (
                  <p className="text-xs text-muted-foreground">
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </RadioGroup>
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
