import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

const progressIndicatorVariants = cva(
  "h-full rounded-full transition-all duration-300",
  {
    variants: {
      variant: {
        default: "bg-primary",
        success: "bg-success",
        destructive: "bg-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ProgressValuePosition = "right" | "bottom";

type ProgressProps = ProgressPrimitive.Root.Props &
  VariantProps<typeof progressIndicatorVariants> & {
    showValue?: boolean;
    valuePosition?: ProgressValuePosition;
  };

function Progress({
  className,
  children,
  value,
  min = 0,
  max = 100,
  variant = "default",
  showValue = false,
  valuePosition = "right",
  ...props
}: ProgressProps) {
  const percentage =
    value === null || max <= min
      ? null
      : Math.round(Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)));

  const baseClassName = cn(
    "w-full",
    showValue && valuePosition === "right" && "flex items-center gap-3",
    showValue && valuePosition === "bottom" && "flex flex-col gap-1.5",
  );

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-variant={variant ?? "default"}
      value={value}
      min={min}
      max={max}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    >
      {children}
      <ProgressTrack className={showValue && valuePosition === "right" ? "flex-1" : undefined}>
        <ProgressIndicator variant={variant} />
      </ProgressTrack>
      {showValue && percentage !== null && (
        <span
          data-slot="progress-value"
          className={cn(
            "shrink-0 text-sm font-medium text-body tabular-nums",
            valuePosition === "bottom" && "self-end",
          )}
        >
          {percentage}%
        </span>
      )}
    </ProgressPrimitive.Root>
  );
}

type ProgressTrackProps = ProgressPrimitive.Track.Props;

function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  const baseClassName =
    "relative h-2 w-full overflow-hidden rounded-full bg-border";

  return (
    <ProgressPrimitive.Track
      data-slot="progress-track"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type ProgressIndicatorProps = ProgressPrimitive.Indicator.Props &
  VariantProps<typeof progressIndicatorVariants>;

function ProgressIndicator({
  className,
  variant = "default",
  ...props
}: ProgressIndicatorProps) {
  const baseClassName = progressIndicatorVariants({ variant });

  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      data-variant={variant ?? "default"}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type ProgressLabelProps = ProgressPrimitive.Label.Props;

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  const baseClassName = "text-sm font-medium text-foreground";

  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type ProgressValueProps = ProgressPrimitive.Value.Props;

function ProgressValue({ className, ...props }: ProgressValueProps) {
  const baseClassName = "text-sm font-medium text-body tabular-nums";

  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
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
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  // eslint-disable-next-line react-refresh/only-export-components
  progressIndicatorVariants,
  type ProgressIndicatorProps,
  type ProgressLabelProps,
  type ProgressProps,
  type ProgressTrackProps,
  type ProgressValuePosition,
  type ProgressValueProps,
};
