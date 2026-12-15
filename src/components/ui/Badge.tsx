import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const badgeVariants = cva(
  [
    "group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden rounded-full border font-medium whitespace-nowrap select-none transition-colors outline-none",
    "[&:is(a,button)]:cursor-pointer",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [&:is(a,button)]:hover:bg-primary-hover [&:is(a,button)]:active:bg-primary-hover/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [&:is(a,button)]:hover:bg-secondary-hover [&:is(a,button)]:active:bg-secondary-hover/80",
        outline:
          "border-border bg-transparent text-foreground [&:is(a,button)]:hover:bg-accent [&:is(a,button)]:hover:text-accent-foreground [&:is(a,button)]:active:bg-accent/80",
        ghost:
          "border-transparent bg-transparent text-foreground [&:is(a,button)]:hover:bg-accent [&:is(a,button)]:hover:text-accent-foreground [&:is(a,button)]:active:bg-accent/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground focus-visible:border-destructive focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 [&:is(a,button)]:hover:bg-destructive-hover [&:is(a,button)]:active:bg-destructive-hover/90",
        success:
          "border-success-subtle-foreground/20 bg-success-subtle text-success-subtle-foreground [&:is(a,button)]:hover:bg-success-subtle/80 [&:is(a,button)]:active:bg-success-subtle/70",
        warning:
          "border-warning-subtle-foreground/20 bg-warning-subtle text-warning-subtle-foreground [&:is(a,button)]:hover:bg-warning-subtle/80 [&:is(a,button)]:active:bg-warning-subtle/70",
        info: "border-info-subtle-foreground/20 bg-info-subtle text-info-subtle-foreground [&:is(a,button)]:hover:bg-info-subtle/80 [&:is(a,button)]:active:bg-info-subtle/70",
        highlight:
          "border-transparent bg-highlight text-highlight-foreground [&:is(a,button)]:hover:bg-highlight/90 [&:is(a,button)]:active:bg-highlight/80",
      },
      size: {
        sm: "h-5 gap-1 px-2 text-xs leading-4 [&_svg:not([class*='size-'])]:size-3 [&_[data-slot=badge-dot]]:size-1.5",
        md: "h-6 gap-1.5 px-2.5 text-xs leading-4 [&_svg:not([class*='size-'])]:size-3.5 [&_[data-slot=badge-dot]]:size-1.5",
        lg: "h-7 gap-1.5 px-3 text-sm leading-5 [&_svg:not([class*='size-'])]:size-4 [&_[data-slot=badge-dot]]:size-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
type BadgeSize = NonNullable<VariantProps<typeof badgeVariants>["size"]>;

type BadgeState = {
  slot: "badge";
  variant: BadgeVariant;
  size: BadgeSize;
  dot: boolean;
};

type BadgeProps = useRender.ComponentProps<"span", BadgeState> &
  VariantProps<typeof badgeVariants> & {
    dot?: boolean;
  };

function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  render,
  ...props
}: BadgeProps) {
  const resolvedVariant: BadgeVariant = variant ?? "default";
  const resolvedSize: BadgeSize = size ?? "md";

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          badgeVariants({ variant: resolvedVariant, size: resolvedSize }),
          className,
        ),
        children: dot ? (
          <>
            <span
              aria-hidden="true"
              data-slot="badge-dot"
              className="shrink-0 rounded-full bg-current"
            />
            {children}
          </>
        ) : (
          children
        ),
      },
      props,
    ),
    render,
    state: {
      slot: "badge",
      variant: resolvedVariant,
      size: resolvedSize,
      dot,
    },
  });
}

export {
  Badge,
  // eslint-disable-next-line react-refresh/only-export-components
  badgeVariants,
  type BadgeProps,
  type BadgeSize,
  type BadgeVariant,
};
