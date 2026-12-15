import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { cn } from "@/utils/cn";

type RadioGroupProps<Value = string> = RadioGroupPrimitive.Props<Value>;

function RadioGroup<Value = string>({
  className,
  ...props
}: RadioGroupProps<Value>) {
  const baseClassName = "grid w-full gap-3";

  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type RadioGroupItemProps<Value = string> = RadioPrimitive.Root.Props<Value>;

function RadioGroupItem<Value = string>({
  className,
  ...props
}: RadioGroupItemProps<Value>) {
  const baseClassName = [
    "peer relative flex aspect-square size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input bg-background shadow-2xs transition-colors outline-none",
    "after:absolute after:-inset-2",
    "hover:border-ring/60",
    "focus-visible:border-ring focus-visible:shadow-[var(--shadow-focus-ring)]",
    "aria-invalid:border-destructive aria-invalid:focus-visible:border-destructive aria-invalid:focus-visible:shadow-[var(--shadow-focus-destructive)]",
    "disabled:cursor-not-allowed disabled:bg-disabled disabled:opacity-60",
    "data-disabled:cursor-not-allowed data-disabled:bg-disabled data-disabled:opacity-60",
  ];

  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex items-center justify-center"
      >
        <span className="size-2 rounded-full bg-primary" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export {
  RadioGroup,
  RadioGroupItem,
  type RadioGroupItemProps,
  type RadioGroupProps,
};
