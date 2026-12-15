import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";

import { cn } from "@/utils/cn";

type SeparatorProps = SeparatorPrimitive.Props;

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  const baseClassName =
    "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch";

  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

export { Separator, type SeparatorProps };
