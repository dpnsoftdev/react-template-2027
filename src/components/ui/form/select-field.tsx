import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  type SelectTriggerProps,
} from "@/components/ui/select";

import { getFieldErrorMessage, useFieldContext } from "./form-context";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectFieldProps {
  label?: string;
  description?: string;
  placeholder?: string;
  options: ReadonlyArray<SelectOption>;
  size?: SelectTriggerProps["size"];
  required?: boolean;
  disabled?: boolean;
  className?: string;
  fieldClassName?: string;
}

export function SelectField({
  label,
  description,
  placeholder,
  options,
  size = "md",
  required = false,
  disabled,
  className,
  fieldClassName,
}: SelectFieldProps) {
  const field = useFieldContext<string>();

  const showError =
    field.state.meta.isTouched || field.form.state.submissionAttempts > 0;
  const errorMessage = showError
    ? getFieldErrorMessage(field.state.meta.errors)
    : undefined;
  const isInvalid = Boolean(errorMessage);

  return (
    <Field invalid={isInvalid} disabled={disabled} className={fieldClassName}>
      {label && <FieldLabel required={required}>{label}</FieldLabel>}
      <Select
        name={field.name}
        value={field.state.value || null}
        disabled={disabled}
        items={options}
        onValueChange={(value) => {
          field.handleChange(value ?? "");
          field.handleBlur();
        }}
      >
        <SelectTrigger
          size={size}
          aria-invalid={isInvalid || undefined}
          onBlur={field.handleBlur}
          className={className}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {description && <FieldDescription>{description}</FieldDescription>}
      {errorMessage && <FieldError>{errorMessage}</FieldError>}
    </Field>
  );
}
