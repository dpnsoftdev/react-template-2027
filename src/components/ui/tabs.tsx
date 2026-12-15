import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

type TabsProps = TabsPrimitive.Root.Props;

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsProps) {
  const baseClassName =
    "group/tabs flex flex-col data-vertical:flex-row data-vertical:gap-4";

  return (
    <TabsPrimitive.Root
      data-slot="tabs"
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

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex items-center group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch",
  {
    variants: {
      variant: {
        line: "w-full gap-6 rounded-none border-b border-border bg-transparent p-0 group-data-vertical/tabs:w-fit group-data-vertical/tabs:gap-1 group-data-vertical/tabs:border-r group-data-vertical/tabs:border-b-0",
        default: "w-fit gap-1 rounded-md bg-muted p-1",
      },
    },
    defaultVariants: {
      variant: "line",
    },
  },
);

type TabsListProps = TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants>;

function TabsList({ className, variant = "line", ...props }: TabsListProps) {
  const baseClassName = tabsListVariants({ variant });

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant ?? "line"}
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type TabsTriggerProps = TabsPrimitive.Tab.Props;

function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  const baseClassName = [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 text-sm whitespace-nowrap text-muted-foreground transition-colors outline-none select-none",
    "hover:text-foreground",
    "data-active:font-medium data-active:text-foreground aria-selected:font-medium aria-selected:text-foreground",
    "focus-visible:rounded-sm focus-visible:shadow-[var(--shadow-focus-ring)]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-disabled-foreground disabled:opacity-60",
    "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground data-disabled:opacity-60",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // Line variant (2px Evergreen bottom underline on active tab)
    "group-data-[variant=line]/tabs-list:px-0.5 group-data-[variant=line]/tabs-list:pt-1 group-data-[variant=line]/tabs-list:pb-2.5",
    "group-data-[variant=line]/tabs-list:after:pointer-events-none group-data-[variant=line]/tabs-list:after:absolute group-data-[variant=line]/tabs-list:after:bg-primary group-data-[variant=line]/tabs-list:after:opacity-0 group-data-[variant=line]/tabs-list:after:transition-opacity",
    "group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:after:inset-x-0 group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:after:-bottom-px group-data-horizontal/tabs:group-data-[variant=line]/tabs-list:after:h-0.5",
    "group-data-vertical/tabs:group-data-[variant=line]/tabs-list:justify-start group-data-vertical/tabs:group-data-[variant=line]/tabs-list:px-3 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:py-2 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:after:inset-y-0 group-data-vertical/tabs:group-data-[variant=line]/tabs-list:after:-right-px group-data-vertical/tabs:group-data-[variant=line]/tabs-list:after:w-0.5",
    "group-data-[variant=line]/tabs-list:data-active:after:opacity-100 group-data-[variant=line]/tabs-list:aria-selected:after:opacity-100",
    // Default (segmented) variant
    "group-data-[variant=default]/tabs-list:rounded-sm group-data-[variant=default]/tabs-list:px-3 group-data-[variant=default]/tabs-list:py-1.5 group-data-[variant=default]/tabs-list:data-active:bg-background group-data-[variant=default]/tabs-list:data-active:shadow-2xs",
  ];

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={
        typeof className === "function"
          ? (state) => cn(baseClassName, className(state))
          : cn(baseClassName, className)
      }
      {...props}
    />
  );
}

type TabsContentProps = TabsPrimitive.Panel.Props;

function TabsContent({ className, ...props }: TabsContentProps) {
  const baseClassName = "mt-4 text-sm focus-visible:outline-none";

  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  // eslint-disable-next-line react-refresh/only-export-components
  tabsListVariants,
  type TabsContentProps,
  type TabsListProps,
  type TabsProps,
  type TabsTriggerProps,
};
