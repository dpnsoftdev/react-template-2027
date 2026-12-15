import { Field as FieldPrimitive } from "@base-ui/react/field";

import { cn } from "@/utils/cn";

type FieldProps = FieldPrimitive.Root.Props;

function Field({ className, ...props }: FieldProps) {
  const baseClassName = "group/field flex flex-col gap-1.5";

  return (
    <FieldPrimitive.Root
      data-slot="field"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type FieldLabelProps = FieldPrimitive.Label.Props & {
  required?: boolean;
};

function FieldLabel({
  className,
  children,
  required = false,
  ...props
}: FieldLabelProps) {
  const baseClassName =
    "inline-flex w-fit items-center text-sm font-medium text-foreground select-none data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground data-disabled:opacity-60";

  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      {children}
      {required && (
        <span className="ml-0.5 text-destructive" aria-hidden="true">
          *
        </span>
      )}
    </FieldPrimitive.Label>
  );
}

type FieldDescriptionProps = FieldPrimitive.Description.Props;

function FieldDescription({ className, ...props }: FieldDescriptionProps) {
  const baseClassName = "text-xs text-muted-foreground";

  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type FieldErrorProps = FieldPrimitive.Error.Props;

function FieldError({
  className,
  children,
  match,
  ...props
}: FieldErrorProps) {
  const baseClassName = "text-xs text-destructive";
  const hasChildren =
    children !== undefined &&
    children !== null &&
    children !== false &&
    children !== "";
  const resolvedMatch = match ?? (hasChildren ? true : undefined);

  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      match={resolvedMatch}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...(children !== undefined ? { children } : {})}
      {...props}
    />
  );
}

export {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  type FieldDescriptionProps,
  type FieldErrorProps,
  type FieldLabelProps,
  type FieldProps,
};
