import { useId } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea, type TextareaProps } from "@/components/ui/textarea";

import { getFieldErrorMessage, useFieldContext } from "./form-context";

export interface TextareaFieldProps
  extends Omit<
    TextareaProps,
    "name" | "value" | "defaultValue" | "onChange" | "onBlur"
  > {
  label?: string;
  description?: string;
  required?: boolean;
  fieldClassName?: string;
}

export function TextareaField({
  id: idProp,
  label,
  description,
  required = false,
  disabled,
  fieldClassName,
  ...textareaProps
}: TextareaFieldProps) {
  const generatedId = useId();
  const textareaId = idProp ?? generatedId;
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
        <FieldLabel htmlFor={textareaId} required={required}>
          {label}
        </FieldLabel>
      )}
      <Textarea
        id={textareaId}
        name={field.name}
        value={field.state.value ?? ""}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        onChange={(event) => field.handleChange(event.target.value)}
        onBlur={field.handleBlur}
        {...textareaProps}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
