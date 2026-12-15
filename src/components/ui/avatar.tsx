import type { ComponentProps, ReactNode } from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const avatarVariants = cva(
  "group/avatar relative inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-muted select-none",
  {
    variants: {
      size: {
        sm: "size-6 text-[10px]",
        md: "size-8 text-xs",
        lg: "size-10 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

type AvatarProps = AvatarPrimitive.Root.Props &
  VariantProps<typeof avatarVariants> & {
    status?: "online";
  };

function Avatar({
  className,
  size = "md",
  status,
  children,
  ...props
}: AvatarProps) {
  const baseClassName = avatarVariants({ size });

  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size ?? "md"}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      {children}
      {status === "online" && <AvatarBadge aria-label="Online" />}
    </AvatarPrimitive.Root>
  );
}

type AvatarImageProps = AvatarPrimitive.Image.Props;

function AvatarImage({ className, ...props }: AvatarImageProps) {
  const baseClassName = "aspect-square size-full rounded-full object-cover";

  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type AvatarFallbackProps = AvatarPrimitive.Fallback.Props;

function AvatarFallback({ className, ...props }: AvatarFallbackProps) {
  const baseClassName =
    "flex size-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground [&_svg]:size-1/2 [&_svg]:shrink-0";

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type AvatarBadgeProps = ComponentProps<"span">;

function AvatarBadge({ className, ...props }: AvatarBadgeProps) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-success ring-2 ring-background select-none",
        "group-data-[size=sm]/avatar:size-1.5",
        "group-data-[size=md]/avatar:size-2",
        "group-data-[size=lg]/avatar:size-2.5",
        className,
      )}
      {...props}
    />
  );
}

type AvatarGroupProps = ComponentProps<"div">;

function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex items-center -space-x-2",
        "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        "*:data-[slot=avatar-group-count]:ring-2 *:data-[slot=avatar-group-count]:ring-background",
        className,
      )}
      {...props}
    />
  );
}

type AvatarGroupCountProps = ComponentProps<"div">;

function AvatarGroupCount({ className, ...props }: AvatarGroupCountProps) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-medium text-muted-foreground select-none",
        "group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-[10px]",
        "group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=lg]/avatar-group:text-sm",
        className,
      )}
      {...props}
    />
  );
}

type AvatarLabelProps = ComponentProps<"div"> & {
  name: ReactNode;
  description?: ReactNode;
};

function AvatarLabel({
  name,
  description,
  children,
  className,
  ...props
}: AvatarLabelProps) {
  return (
    <div
      data-slot="avatar-label"
      className={cn("inline-flex items-center gap-2.5", className)}
      {...props}
    >
      {children}
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm leading-tight font-medium text-foreground">
          {name}
        </span>
        {description && (
          <span className="truncate text-xs leading-tight text-muted-foreground">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}

export {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  AvatarLabel,
  // eslint-disable-next-line react-refresh/only-export-components
  avatarVariants,
  type AvatarBadgeProps,
  type AvatarFallbackProps,
  type AvatarGroupCountProps,
  type AvatarGroupProps,
  type AvatarImageProps,
  type AvatarLabelProps,
  type AvatarProps,
};
