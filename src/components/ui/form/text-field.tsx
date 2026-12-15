import type { ReactNode } from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input, type InputProps } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupIcon,
} from "@/components/ui/input-group";

import { getFieldErrorMessage, useFieldContext } from "./form-context";

export interface TextFieldProps
  extends Omit<
    InputProps,
    "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "prefix"
  > {
  label?: string;
  description?: string;
  required?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fieldClassName?: string;
}

export function TextField({
  label,
  description,
  required = false,
  disabled,
  prefix,
  suffix,
  leftIcon,
  rightIcon,
  fieldClassName,
  ...inputProps
}: TextFieldProps) {
  const field = useFieldContext<string>();

  const showError =
    field.state.meta.isTouched || field.form.state.submissionAttempts > 0;
  const errorMessage = showError
    ? getFieldErrorMessage(field.state.meta.errors)
    : undefined;
  const isInvalid = Boolean(errorMessage);

  const hasGroupDecorations =
    prefix !== undefined ||
    suffix !== undefined ||
    leftIcon !== undefined ||
    rightIcon !== undefined;

  const inputElement = (
    <Input
      name={field.name}
      value={field.state.value ?? ""}
      disabled={disabled}
      aria-invalid={isInvalid || undefined}
      onChange={(event) => field.handleChange(event.target.value)}
      onBlur={field.handleBlur}
      {...inputProps}
    />
  );

  return (
    <Field invalid={isInvalid} disabled={disabled} className={fieldClassName}>
      {label && <FieldLabel required={required}>{label}</FieldLabel>}
      {hasGroupDecorations ? (
        <InputGroup>
          {prefix !== undefined && (
            <InputGroupAddon position="prefix">{prefix}</InputGroupAddon>
          )}
          {leftIcon !== undefined && (
            <InputGroupIcon>{leftIcon}</InputGroupIcon>
          )}
          {inputElement}
          {rightIcon !== undefined && (
            <InputGroupIcon>{rightIcon}</InputGroupIcon>
          )}
          {suffix !== undefined && (
            <InputGroupAddon position="suffix">{suffix}</InputGroupAddon>
          )}
        </InputGroup>
      ) : (
        inputElement
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
