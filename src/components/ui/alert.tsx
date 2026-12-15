import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const alertVariants = cva(
  "group/alert relative w-full text-sm [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default:
          "border-utility-gray-border bg-utility-gray-subtle text-utility-gray-foreground",
        brand:
          "border-utility-evergreen-border bg-primary-subtle text-primary-subtle-foreground",
        info: "border-utility-blue-border bg-info-subtle text-info-subtle-foreground",
        success:
          "border-utility-green-border bg-success-subtle text-success-subtle-foreground",
        warning:
          "border-utility-amber-border bg-warning-subtle text-warning-subtle-foreground",
        destructive:
          "border-utility-red-border bg-destructive-subtle text-destructive-subtle-foreground",
      },
      layout: {
        inline:
          "grid items-start gap-x-3 gap-y-1 rounded-xl border p-4 has-[>svg]:grid-cols-[auto_1fr] [&>svg]:col-start-1 [&>svg]:row-start-1 [&>svg]:mt-0.5",
        banner:
          "flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-none border-x-0 border-y px-4 py-3 sm:flex-nowrap",
      },
    },
    defaultVariants: {
      variant: "default",
      layout: "inline",
    },
  },
);

type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>;

function Alert({
  className,
  variant = "default",
  layout = "inline",
  ...props
}: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      data-layout={layout ?? "inline"}
      role="alert"
      className={cn(alertVariants({ variant, layout }), className)}
      {...props}
    />
  );
}

type AlertTitleProps = ComponentProps<"div">;

function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "leading-snug font-semibold text-current",
        "group-data-[layout=inline]/alert:group-has-[>svg]/alert:col-start-2",
        "group-data-[layout=banner]/alert:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

type AlertDescriptionProps = ComponentProps<"div">;

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-sm leading-relaxed text-current/90 [&_a]:underline [&_a]:underline-offset-4",
        "group-data-[layout=inline]/alert:group-has-[>svg]/alert:col-start-2",
        "group-data-[layout=banner]/alert:min-w-0 group-data-[layout=banner]/alert:flex-1 group-data-[layout=banner]/alert:truncate",
        className,
      )}
      {...props}
    />
  );
}

type AlertActionProps = ComponentProps<"div"> & {
  position?: "inline" | "top-right";
};

function AlertAction({
  className,
  position = "inline",
  ...props
}: AlertActionProps) {
  return (
    <div
      data-slot="alert-action"
      data-position={position}
      className={cn(
        "flex items-center gap-3 text-sm font-medium text-current",
        position === "top-right"
          ? "group-data-[layout=inline]/alert:absolute group-data-[layout=inline]/alert:top-3.5 group-data-[layout=inline]/alert:right-3.5 group-data-[layout=banner]/alert:ml-auto group-data-[layout=banner]/alert:shrink-0"
          : [
              "group-data-[layout=inline]/alert:mt-2 group-data-[layout=inline]/alert:group-has-[>svg]/alert:col-start-2",
              "group-data-[layout=banner]/alert:ml-auto group-data-[layout=banner]/alert:shrink-0",
            ],
        className,
      )}
      {...props}
    />
  );
}

export {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  // eslint-disable-next-line react-refresh/only-export-components
  alertVariants,
  type AlertActionProps,
  type AlertDescriptionProps,
  type AlertProps,
  type AlertTitleProps,
};
