import { createContext, useContext, useMemo } from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";

import { toggleVariants } from "@/components/ui/toggle";
import { cn } from "@/utils/cn";

type ToggleGroupSpacing = "joined" | "spaced";

interface ToggleGroupContextValue extends VariantProps<typeof toggleVariants> {
  spacing: ToggleGroupSpacing;
  orientation: "horizontal" | "vertical";
}

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
  variant: "default",
  size: "md",
  spacing: "joined",
  orientation: "horizontal",
});

type ToggleGroupProps<Value extends string = string> =
  ToggleGroupPrimitive.Props<Value> &
    VariantProps<typeof toggleVariants> & {
      spacing?: ToggleGroupSpacing;
      type?: "single" | "multiple";
    };

function ToggleGroup<Value extends string = string>({
  className,
  variant = "default",
  size = "md",
  spacing = "joined",
  orientation = "horizontal",
  type,
  multiple,
  children,
  ...props
}: ToggleGroupProps<Value>) {
  const resolvedMultiple =
    multiple ?? (type !== undefined ? type === "multiple" : undefined);

  const contextValue = useMemo<ToggleGroupContextValue>(
    () => ({
      variant,
      size,
      spacing,
      orientation,
    }),
    [variant, size, spacing, orientation],
  );

  const baseClassName = cn(
    "group/toggle-group inline-flex w-fit items-center",
    orientation === "vertical" ? "flex-col items-stretch" : "flex-row",
    spacing === "spaced" ? "gap-2" : "gap-0",
  );

  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant ?? "default"}
      data-size={size ?? "md"}
      data-spacing={spacing}
      orientation={orientation}
      multiple={resolvedMultiple}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      <ToggleGroupContext.Provider value={contextValue}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

type ToggleGroupItemProps<Value extends string = string> =
  TogglePrimitive.Props<Value> & VariantProps<typeof toggleVariants>;

function ToggleGroupItem<Value extends string = string>({
  className,
  variant,
  size,
  ...props
}: ToggleGroupItemProps<Value>) {
  const context = useContext(ToggleGroupContext);
  const resolvedVariant = variant ?? context.variant ?? "default";
  const resolvedSize = size ?? context.size ?? "md";
  const isJoined = context.spacing === "joined";
  const isVertical = context.orientation === "vertical";

  const baseClassName = cn(
    toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
    isJoined && [
      "rounded-none data-pressed:z-10",
      isVertical
        ? "first:rounded-t-md last:rounded-b-md"
        : "first:rounded-l-md last:rounded-r-md",
      resolvedVariant !== "default" &&
        (isVertical ? "-mt-px first:mt-0" : "-ml-px first:ml-0"),
    ],
  );

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={resolvedVariant}
      data-size={resolvedSize}
      data-spacing={context.spacing}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

export {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupItemProps,
  type ToggleGroupProps,
  type ToggleGroupSpacing,
};
