import type { ComponentProps, MouseEvent } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

type InputGroupProps = ComponentProps<"div">;

function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "flex w-full items-center overflow-hidden rounded-md border border-input bg-background shadow-2xs transition-colors",
        "has-[:focus-visible]:border-ring has-[:focus-visible]:shadow-[var(--shadow-focus-ring)]",
        "has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:has-[:focus-visible]:border-destructive has-[[aria-invalid=true]]:has-[:focus-visible]:shadow-[var(--shadow-focus-destructive)]",
        "has-[:disabled]:cursor-not-allowed has-[:disabled]:bg-disabled has-[:disabled]:opacity-60",
        "[&_[data-slot=input]]:flex-1 [&_[data-slot=input]]:rounded-none [&_[data-slot=input]]:border-0 [&_[data-slot=input]]:bg-transparent [&_[data-slot=input]]:shadow-none [&_[data-slot=input]]:focus-visible:shadow-none [&_[data-slot=input]]:disabled:bg-transparent [&_[data-slot=input]]:disabled:opacity-100",
        "[&_[data-slot=input-group-icon]+[data-slot=input]]:pl-0 [&_[data-slot=input]:has(+[data-slot=input-group-icon])]:pr-0",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex shrink-0 items-center self-stretch border-input bg-muted px-3 text-sm text-muted-foreground select-none",
  {
    variants: {
      position: {
        auto: "first:border-r [&:not(:first-child)]:last:border-l",
        prefix: "border-r",
        suffix: "border-l",
      },
    },
    defaultVariants: {
      position: "auto",
    },
  },
);

type InputGroupAddonProps = ComponentProps<"div"> & {
  position?: Exclude<
    VariantProps<typeof inputGroupAddonVariants>["position"],
    "auto"
  >;
};

function focusSiblingInput(event: MouseEvent<HTMLDivElement>) {
  const target = event.target as HTMLElement;
  if (target.closest("button, a, input, select, textarea")) {
    return;
  }
  event.currentTarget.parentElement
    ?.querySelector<HTMLInputElement>("[data-slot='input'], input")
    ?.focus();
}

function InputGroupAddon({
  className,
  position,
  onClick,
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      data-slot="input-group-addon"
      data-position={position}
      className={cn(
        inputGroupAddonVariants({ position: position ?? "auto" }),
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          focusSiblingInput(event);
        }
      }}
      {...props}
    />
  );
}

type InputGroupIconProps = ComponentProps<"div">;

function InputGroupIcon({
  className,
  onClick,
  ...props
}: InputGroupIconProps) {
  return (
    <div
      data-slot="input-group-icon"
      className={cn(
        "flex shrink-0 items-center justify-center px-2.5 text-muted-foreground [&_svg]:size-4",
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          focusSiblingInput(event);
        }
      }}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupIcon,
  // eslint-disable-next-line react-refresh/only-export-components
  inputGroupAddonVariants,
  type InputGroupAddonProps,
  type InputGroupIconProps,
  type InputGroupProps,
};
