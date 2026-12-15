import { useState } from "react";
import {
  ArrowRight,
  Download,
  Loader2,
  Mail,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react";

import { Button, type buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import type { VariantProps } from "class-variance-authority";

import {
  CopyButton,
  DocPageHeader,
  PreviewCard,
  PropsTable,
  SectionHeading,
  type PropRow,
} from "./DocPrimitives";

type ButtonVariant = NonNullable<
  VariantProps<typeof buttonVariants>["variant"]
>;
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>["size"]>;

const BUTTON_VARIANTS: Array<{ value: ButtonVariant; label: string }> = [
  { value: "default", label: "Default" },
  { value: "secondary", label: "Secondary" },
  { value: "outline", label: "Outline" },
  { value: "ghost", label: "Ghost" },
  { value: "destructive", label: "Destructive" },
  { value: "link", label: "Link" },
  { value: "link-underline", label: "Link Underline" },
  { value: "link-secondary", label: "Link Secondary" },
];

const BUTTON_SIZES: Array<{
  value: ButtonSize;
  label: string;
  isIcon?: boolean;
}> = [
  { value: "sm", label: "sm (32px)" },
  { value: "default", label: "default (36px)" },
  { value: "lg", label: "lg (40px)" },
  { value: "icon-sm", label: "icon-sm (32×32)", isIcon: true },
  { value: "icon", label: "icon (36×36)", isIcon: true },
  { value: "icon-lg", label: "icon-lg (40×40)", isIcon: true },
];

const BUTTON_PROPS: PropRow[] = [
  {
    name: "variant",
    type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "link-underline" | "link-secondary"',
    defaultValue: '"default"',
    description: "Visual style and semantic emphasis of the button.",
  },
  {
    name: "size",
    type: '"default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg"',
    defaultValue: '"default"',
    description:
      "Controls height, padding, and gap. Use icon-* variants for square icon-only buttons.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Disables pointer events and reduces opacity to 50% while preserving accessible attributes.",
  },
  {
    name: "aria-invalid",
    type: "boolean",
    defaultValue: "false",
    description:
      "Applies destructive border and ring tokens to indicate validation error state.",
  },
  {
    name: "className",
    type: "string",
    description: "Additional Tailwind classes merged via cn().",
  },
  {
    name: "...props",
    type: "ButtonPrimitive.Props",
    description:
      "Forwards all @base-ui/react/button props including render, focusableWhenDisabled, and native button attributes.",
  },
];

const VARIANTS_CODE = `import { Button } from "@/components/ui/button";

export function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
      <Button variant="link-underline">Link Underline</Button>
      <Button variant="link-secondary">Link Secondary</Button>
    </div>
  );
}`;

const SIZES_CODE = `import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon-sm" aria-label="Add small">
        <Plus />
      </Button>
      <Button size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button size="icon-lg" aria-label="Add large">
        <Plus />
      </Button>
    </div>
  );
}`;

const ICONS_CODE = `import { ArrowRight, Download, Mail, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonWithIconsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <Mail />
        Send Invite
      </Button>
      <Button variant="outline">
        Continue
        <ArrowRight />
      </Button>
      <Button variant="secondary">
        <Download />
        Export CSV
      </Button>
      <Button variant="destructive">
        <Trash2 />
        Delete
      </Button>
    </div>
  );
}`;

const STATES_CODE = `import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ButtonStatesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Disabled Primary</Button>
      <Button variant="outline" disabled>Disabled Outline</Button>
      <Button disabled>
        <Loader2 className="animate-spin" />
        Saving...
      </Button>
      <Button variant="outline" aria-invalid>
        Invalid State
      </Button>
    </div>
  );
}`;

export function ButtonDocs() {
  const [variant, setVariant] = useState<ButtonVariant>("default");
  const [size, setSize] = useState<ButtonSize>("default");
  const [label, setLabel] = useState("Create Order");
  const [withIcon, setWithIcon] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  const isIconOnly = size.startsWith("icon");

  const playgroundCode = (() => {
    const props: string[] = [];
    if (variant !== "default") props.push(`variant="${variant}"`);
    if (size !== "default") props.push(`size="${size}"`);
    if (disabled) props.push("disabled");
    if (invalid) props.push("aria-invalid");
    if (isIconOnly) props.push(`aria-label="${label || "Action"}"`);

    const propsStr = props.length > 0 ? ` ${props.join(" ")}` : "";
    if (isIconOnly) {
      return `<Button${propsStr}>\n  <Plus />\n</Button>`;
    }
    if (withIcon) {
      return `<Button${propsStr}>\n  <Plus />\n  ${label || "Button"}\n</Button>`;
    }
    return `<Button${propsStr}>${label || "Button"}</Button>`;
  })();

  const triggerLoadingDemo = () => {
    setIsLoadingDemo(true);
    window.setTimeout(() => setIsLoadingDemo(false), 1400);
  };

  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Components"
        title="Button"
        description="Triggers an action or event such as submitting a form, opening a dialog, or navigating. Built on @base-ui/react/button with 8 semantic variants and 6 sizes."
        filePath="src/components/ui/button.tsx"
        importCode='import { Button } from "@/components/ui/button";'
        badges={[
          { label: "@base-ui/react/button", variant: "secondary" },
          { label: "8 Variants", variant: "default" },
          { label: "6 Sizes", variant: "outline" },
        ]}
      />

      {/* Interactive Playground */}
      <section className="space-y-4">
        <SectionHeading
          id="playground"
          title="Interactive Playground"
          description="Combine variants, sizes, icon placement, and states to test behavior and copy the exact JSX."
        />

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
          <div className="grid lg:grid-cols-[1fr_300px]">
            {/* Stage + Generated Code */}
            <div className="flex flex-col border-b border-border lg:border-r lg:border-b-0">
              <div className="flex min-h-56 flex-1 items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-8">
                <Button
                  variant={variant}
                  size={size}
                  disabled={disabled}
                  aria-invalid={invalid || undefined}
                  aria-label={isIconOnly ? label || "Action" : undefined}
                >
                  {isIconOnly ? (
                    <Plus />
                  ) : (
                    <>
                      {withIcon && <Plus />}
                      {label || "Button"}
                    </>
                  )}
                </Button>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/50 px-4 py-2.5">
                <pre className="overflow-x-auto font-mono text-xs text-foreground">
                  <code>{playgroundCode}</code>
                </pre>
                <CopyButton value={playgroundCode} className="shrink-0" />
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-5 bg-muted/20 p-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground">
                  Variant
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {BUTTON_VARIANTS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setVariant(item.value)}
                      className={cn(
                        "cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] transition-colors",
                        variant === item.value
                          ? "border-primary bg-primary-subtle font-semibold text-primary-subtle-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.value}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-foreground">
                  Size
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {BUTTON_SIZES.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setSize(item.value)}
                      className={cn(
                        "cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] transition-colors",
                        size === item.value
                          ? "border-primary bg-primary-subtle font-semibold text-primary-subtle-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.value}
                    </button>
                  ))}
                </div>
              </div>

              {!isIconOnly && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="button-playground-label"
                    className="text-xs font-semibold text-foreground"
                  >
                    Label
                  </label>
                  <input
                    id="button-playground-label"
                    type="text"
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  />
                </div>
              )}

              <div className="space-y-2 border-t border-border pt-4">
                <span className="block text-xs font-semibold text-foreground">
                  Options
                </span>
                <div className="space-y-2">
                  {!isIconOnly && (
                    <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                      <span>Leading Icon</span>
                      <input
                        type="checkbox"
                        checked={withIcon}
                        onChange={(e) => setWithIcon(e.target.checked)}
                        className="size-4 accent-primary"
                      />
                    </label>
                  )}
                  <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                    <span>Disabled</span>
                    <input
                      type="checkbox"
                      checked={disabled}
                      onChange={(e) => setDisabled(e.target.checked)}
                      className="size-4 accent-primary"
                    />
                  </label>
                  <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                    <span>Invalid (aria-invalid)</span>
                    <input
                      type="checkbox"
                      checked={invalid}
                      onChange={(e) => setInvalid(e.target.checked)}
                      className="size-4 accent-primary"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Variants */}
      <section className="space-y-4">
        <SectionHeading
          id="variants"
          title="Variants"
          description="Use default for primary actions, secondary/outline for supporting actions, ghost for toolbars, destructive for irreversible actions, and link variants for inline text actions."
        />
        <PreviewCard
          title="All 8 Variants"
          description="Link variants automatically remove horizontal padding via CVA compoundVariants."
          code={VARIANTS_CODE}
          stageClassName="gap-4"
        >
          {BUTTON_VARIANTS.map((item) => (
            <div key={item.value} className="flex flex-col items-center gap-2">
              <Button variant={item.value}>{item.label}</Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                {item.value}
              </code>
            </div>
          ))}
        </PreviewCard>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <SectionHeading
          id="sizes"
          title="Sizes"
          description="Three text sizes (sm, default, lg) and three matching square icon-only sizes (icon-sm, icon, icon-lg)."
        />
        <PreviewCard
          title="Text & Icon Sizes"
          code={SIZES_CODE}
          stageClassName="flex-col gap-6"
        >
          <div className="flex flex-wrap items-end justify-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <Button size="sm">Small</Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                sm · 32px
              </code>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button size="default">Default</Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                default · 36px
              </code>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button size="lg">Large</Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                lg · 40px
              </code>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <Button variant="outline" size="icon-sm" aria-label="Search">
                <Search />
              </Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                icon-sm
              </code>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button variant="outline" size="icon" aria-label="Add">
                <Plus />
              </Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                icon
              </code>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button variant="outline" size="icon-lg" aria-label="Settings">
                <Settings />
              </Button>
              <code className="font-mono text-[10px] text-muted-foreground">
                icon-lg
              </code>
            </div>
          </div>
        </PreviewCard>
      </section>

      {/* With Icons */}
      <section className="space-y-4">
        <SectionHeading
          id="with-icons"
          title="With Icons"
          description="Direct SVG children are automatically sized to 16px (size-4) and spaced according to the button size."
        />
        <PreviewCard title="Leading & Trailing Icons" code={ICONS_CODE}>
          <Button>
            <Mail />
            Send Invite
          </Button>
          <Button variant="outline">
            Continue
            <ArrowRight />
          </Button>
          <Button variant="secondary">
            <Download />
            Export CSV
          </Button>
          <Button variant="destructive">
            <Trash2 />
            Delete
          </Button>
        </PreviewCard>
      </section>

      {/* States */}
      <section className="space-y-4">
        <SectionHeading
          id="states"
          title="States"
          description="Disabled, loading, and aria-invalid validation states."
        />
        <PreviewCard title="Interactive & Disabled States" code={STATES_CODE}>
          <Button disabled>Disabled Primary</Button>
          <Button variant="outline" disabled>
            Disabled Outline
          </Button>
          <Button onClick={triggerLoadingDemo} disabled={isLoadingDemo}>
            {isLoadingDemo ? (
              <>
                <Loader2 className="animate-spin" />
                Saving...
              </>
            ) : (
              "Click to Test Loading"
            )}
          </Button>
          <Button variant="outline" aria-invalid>
            Invalid State
          </Button>
        </PreviewCard>
      </section>

      {/* API Reference */}
      <section className="space-y-4">
        <SectionHeading
          id="api"
          title="API Reference"
          description="Props accepted by the Button component."
        />
        <PropsTable rows={BUTTON_PROPS} />
      </section>
    </div>
  );
}
