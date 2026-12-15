import type { ComponentProps } from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { cva, type VariantProps } from "class-variance-authority";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

type AlertDialogProps = AlertDialogPrimitive.Root.Props;

function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

type AlertDialogTriggerProps = AlertDialogPrimitive.Trigger.Props;

function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  );
}

type AlertDialogPortalProps = AlertDialogPrimitive.Portal.Props;

function AlertDialogPortal(props: AlertDialogPortalProps) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  );
}

type AlertDialogCloseProps = AlertDialogPrimitive.Close.Props;

function AlertDialogClose(props: AlertDialogCloseProps) {
  return (
    <AlertDialogPrimitive.Close data-slot="alert-dialog-close" {...props} />
  );
}

type AlertDialogOverlayProps = AlertDialogPrimitive.Backdrop.Props;

function AlertDialogOverlay({ className, ...props }: AlertDialogOverlayProps) {
  const baseClassName =
    "fixed inset-0 isolate z-50 bg-overlay duration-150 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0";

  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

const alertDialogContentVariants = cva(
  [
    "group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border border-border bg-background p-6 text-foreground shadow-lg duration-150 outline-none",
    "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
    "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
  ],
  {
    variants: {
      size: {
        sm: "sm:max-w-sm",
        md: "sm:max-w-lg",
        lg: "sm:max-w-2xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type AlertDialogContentProps = AlertDialogPrimitive.Popup.Props &
  VariantProps<typeof alertDialogContentVariants>;

function AlertDialogContent({
  className,
  size = "md",
  ...props
}: AlertDialogContentProps) {
  const baseClassName = alertDialogContentVariants({ size });

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={size ?? "md"}
        className={
          typeof className === "function"
            ? (state) => cn(baseClassName, className(state))
            : cn(baseClassName, className)
        }
        {...props}
      />
    </AlertDialogPortal>
  );
}

type AlertDialogHeaderProps = ComponentProps<"div">;

function AlertDialogHeader({ className, ...props }: AlertDialogHeaderProps) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn(
        "group/alert-dialog-header grid gap-x-4 gap-y-1.5 text-left has-data-[slot=alert-dialog-media]:grid-cols-[auto_1fr] has-data-[slot=alert-dialog-media]:items-start",
        className,
      )}
      {...props}
    />
  );
}

const alertDialogMediaVariants = cva(
  "row-span-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary-subtle text-primary-subtle-foreground",
        destructive: "bg-destructive-subtle text-destructive",
        warning: "bg-warning-subtle text-warning-subtle-foreground",
        info: "bg-info-subtle text-info-subtle-foreground",
        success: "bg-success-subtle text-success-subtle-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type AlertDialogMediaProps = ComponentProps<"div"> &
  VariantProps<typeof alertDialogMediaVariants>;

function AlertDialogMedia({
  className,
  variant = "default",
  ...props
}: AlertDialogMediaProps) {
  return (
    <div
      data-slot="alert-dialog-media"
      data-variant={variant ?? "default"}
      className={cn(alertDialogMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

type AlertDialogFooterProps = ComponentProps<"div">;

function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

type AlertDialogTitleProps = AlertDialogPrimitive.Title.Props;

function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  const baseClassName =
    "text-lg leading-snug font-semibold text-foreground group-has-data-[slot=alert-dialog-media]/alert-dialog-header:col-start-2";

  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type AlertDialogDescriptionProps = AlertDialogPrimitive.Description.Props;

function AlertDialogDescription({
  className,
  ...props
}: AlertDialogDescriptionProps) {
  const baseClassName =
    "text-sm text-muted-foreground group-has-data-[slot=alert-dialog-media]/alert-dialog-header:col-start-2";

  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type AlertDialogActionProps = Omit<ComponentProps<typeof Button>, "variant"> & {
  variant?: "default" | "destructive";
};

function AlertDialogAction({
  className,
  variant = "default",
  size = "default",
  ...props
}: AlertDialogActionProps) {
  return (
    <Button
      data-slot="alert-dialog-action"
      variant={variant}
      size={size}
      className={className}
      {...props}
    />
  );
}

type AlertDialogCancelProps = AlertDialogPrimitive.Close.Props &
  Pick<VariantProps<typeof buttonVariants>, "variant" | "size">;

function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogCancelProps) {
  const baseClassName = buttonVariants({ variant, size });

  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
  // eslint-disable-next-line react-refresh/only-export-components
  alertDialogContentVariants,
  // eslint-disable-next-line react-refresh/only-export-components
  alertDialogMediaVariants,
  type AlertDialogActionProps,
  type AlertDialogCancelProps,
  type AlertDialogCloseProps,
  type AlertDialogContentProps,
  type AlertDialogDescriptionProps,
  type AlertDialogFooterProps,
  type AlertDialogHeaderProps,
  type AlertDialogMediaProps,
  type AlertDialogOverlayProps,
  type AlertDialogPortalProps,
  type AlertDialogProps,
  type AlertDialogTitleProps,
  type AlertDialogTriggerProps,
};
