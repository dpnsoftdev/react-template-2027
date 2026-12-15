import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

import { cn } from "@/utils/cn";

type CollapsibleProps = CollapsiblePrimitive.Root.Props;

function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={
        typeof className === "function"
          ? (state) => cn(className(state))
          : cn(className)
      }
      {...props}
    />
  );
}

type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props;

function CollapsibleTrigger({ className, ...props }: CollapsibleTriggerProps) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={
        typeof className === "function"
          ? (state) => cn(className(state))
          : cn(className)
      }
      {...props}
    />
  );
}

type CollapsibleContentProps = CollapsiblePrimitive.Panel.Props;

function CollapsibleContent({ className, ...props }: CollapsibleContentProps) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={
        typeof className === "function"
          ? (state) => cn(className(state))
          : cn(className)
      }
      {...props}
    />
  );
}

export {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  type CollapsibleContentProps,
  type CollapsibleProps,
  type CollapsibleTriggerProps,
};
