import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Sparkles,
  Tag,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { BadgeSize, BadgeVariant } from "@/components/ui/badge";
import { cn } from "@/utils/cn";

import {
  CopyButton,
  DocPageHeader,
  PreviewCard,
  PropsTable,
  SectionHeading,
  type PropRow,
} from "./DocPrimitives";

const CORE_VARIANTS: BadgeVariant[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
];

const STATUS_VARIANTS: BadgeVariant[] = [
  "success",
  "warning",
  "info",
  "highlight",
];

const BADGE_SIZES: BadgeSize[] = ["sm", "md", "lg"];

const ALL_VARIANT_GROUPS: Array<{ label: string; items: BadgeVariant[] }> = [
  { label: "Core", items: CORE_VARIANTS },
  { label: "Status & Highlight", items: STATUS_VARIANTS },
];

const CUSTOM_HUE_EXAMPLES = [
  {
    label: "Indigo",
    className:
      "border-utility-indigo-border bg-utility-indigo-subtle text-utility-indigo-foreground [&_[data-slot=badge-dot]]:bg-utility-indigo-solid",
  },
  {
    label: "Purple",
    className:
      "border-utility-purple-border bg-utility-purple-subtle text-utility-purple-foreground [&_[data-slot=badge-dot]]:bg-utility-purple-solid",
  },
  {
    label: "Teal",
    className:
      "border-utility-teal-border bg-utility-teal-subtle text-utility-teal-foreground [&_[data-slot=badge-dot]]:bg-utility-teal-solid",
  },
  {
    label: "Pink",
    className:
      "border-utility-pink-border bg-utility-pink-subtle text-utility-pink-foreground [&_[data-slot=badge-dot]]:bg-utility-pink-solid",
  },
];

const BADGE_PROPS: PropRow[] = [
  {
    name: "variant",
    type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "success" | "warning" | "info" | "highlight"',
    defaultValue: '"default"',
    description:
      "Selects between 5 core roles and 4 semantic status/highlight styles.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description:
      "Controls height, horizontal padding, gap, typography, icon size, and dot size.",
  },
  {
    name: "dot",
    type: "boolean",
    defaultValue: "false",
    description:
      'Renders a circular status indicator (data-slot="badge-dot") before children that inherits currentColor.',
  },
  {
    name: "render",
    type: "useRender.ComponentProps<'span'>['render']",
    description:
      "Polymorphic Base UI render prop to output another element (e.g. render={<a href='...' />} or render={<button type='button' />}) with interactive hover and active states.",
  },
  {
    name: "className",
    type: "string",
    description:
      "Additional Tailwind classes merged last via cn() for one-off colors or layout overrides.",
  },
  {
    name: "children",
    type: "React.ReactNode",
    description:
      "Badge text and optional leading/trailing icons (auto-sized per size variant).",
  },
];

const CORE_STATUS_CODE = `import { Badge } from "@/components/ui/badge";

export function BadgeVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Core */}
      <Badge variant="default">Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="destructive">Destructive</Badge>

      {/* Status & Highlight */}
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="highlight">Highlight</Badge>
    </div>
  );
}`;

const SIZES_CODE = `import { Badge } from "@/components/ui/badge";

export function BadgeSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="sm" dot>Small</Badge>
      <Badge size="md" dot>Medium</Badge>
      <Badge size="lg" dot>Large</Badge>
    </div>
  );
}`;

const CUSTOM_HUES_CODE = `import { Badge } from "@/components/ui/badge";

export function BadgeCustomHueDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge
        variant="outline"
        dot
        className="border-utility-indigo-border bg-utility-indigo-subtle text-utility-indigo-foreground [&_[data-slot=badge-dot]]:bg-utility-indigo-solid"
      >
        Indigo
      </Badge>
      <Badge
        variant="outline"
        dot
        className="border-utility-purple-border bg-utility-purple-subtle text-utility-purple-foreground [&_[data-slot=badge-dot]]:bg-utility-purple-solid"
      >
        Purple
      </Badge>
    </div>
  );
}`;

const DOT_ICONS_CODE = `import { AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function BadgeDotAndIconsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="success" dot>Operational</Badge>
      <Badge variant="warning" dot>Degraded</Badge>
      <Badge variant="destructive" dot>Offline</Badge>
      <Badge variant="info" dot>Syncing</Badge>

      <Badge variant="success">
        <CheckCircle2 />
        Verified
      </Badge>
      <Badge variant="warning">
        <AlertTriangle />
        Review Required
      </Badge>
      <Badge variant="info">
        <Info />
        Beta
      </Badge>
      <Badge variant="highlight">
        <Sparkles />
        Featured
      </Badge>
    </div>
  );
}`;

const POLYMORPHIC_CODE = `import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function BadgeLinkDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="default" render={<a href="#polymorphic" />}>
        Primary Link
        <ArrowUpRight />
      </Badge>
      <Badge variant="secondary" render={<a href="#polymorphic" />}>
        Secondary Link
        <ArrowUpRight />
      </Badge>
      <Badge variant="outline" render={<a href="#polymorphic" />}>
        Outline Link
        <ArrowUpRight />
      </Badge>
      <Badge variant="ghost" render={<a href="#polymorphic" />}>
        Ghost Link
        <ArrowUpRight />
      </Badge>
      <Badge variant="destructive" render={<a href="#polymorphic" />}>
        Destructive Link
        <ArrowUpRight />
      </Badge>
    </div>
  );
}`;

export function BadgeDocs() {
  const [variant, setVariant] = useState<BadgeVariant>("default");
  const [size, setSize] = useState<BadgeSize>("md");
  const [dot, setDot] = useState(true);
  const [withIcon, setWithIcon] = useState(false);
  const [asLink, setAsLink] = useState(false);
  const [label, setLabel] = useState("In Production");

  const playgroundCode = (() => {
    const props: string[] = [];
    if (variant !== "default") props.push(`variant="${variant}"`);
    if (size !== "md") props.push(`size="${size}"`);
    if (dot) props.push("dot");
    if (asLink) props.push('render={<a href="#playground" />}');

    const propsStr = props.length > 0 ? ` ${props.join(" ")}` : "";
    if (withIcon) {
      return `<Badge${propsStr}>\n  <Tag />\n  ${label || "Badge"}\n</Badge>`;
    }
    return `<Badge${propsStr}>${label || "Badge"}</Badge>`;
  })();

  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Components"
        title="Badge"
        description="Lean, semantic pill primitive for statuses, counts, and labels. Includes 9 semantic variants, 3 sizes, an optional status dot, full interactive states, and Base UI polymorphic rendering."
        filePath="src/components/ui/badge.tsx"
        importCode='import { Badge } from "@/components/ui/badge";'
        badges={[
          { label: "@base-ui/react/use-render", variant: "secondary" },
          { label: "9 Variants", variant: "default" },
          { label: "3 Sizes", variant: "outline" },
        ]}
      />

      {/* Interactive Playground */}
      <section className="space-y-4">
        <SectionHeading
          id="playground"
          title="Interactive Playground"
          description="Explore semantic variants, sizes, dot indicators, icons, and anchor rendering."
        />

        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
          <div className="grid lg:grid-cols-[1fr_320px]">
            <div className="flex flex-col border-b border-border lg:border-r lg:border-b-0">
              <div className="flex min-h-56 flex-1 items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-8">
                <Badge
                  variant={variant}
                  size={size}
                  dot={dot}
                  render={
                    asLink ? (
                      <a
                        href="#playground"
                        onClick={(e) => e.preventDefault()}
                      />
                    ) : undefined
                  }
                >
                  {withIcon && <Tag />}
                  {label || "Badge"}
                </Badge>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border bg-muted/50 px-4 py-2.5">
                <pre className="overflow-x-auto font-mono text-xs text-foreground">
                  <code>{playgroundCode}</code>
                </pre>
                <CopyButton value={playgroundCode} className="shrink-0" />
              </div>
            </div>

            <div className="space-y-4 bg-muted/20 p-5">
              {ALL_VARIANT_GROUPS.map((group) => (
                <div key={group.label} className="space-y-1.5">
                  <span className="block text-xs font-semibold text-foreground">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setVariant(item)}
                        className={cn(
                          "cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors",
                          variant === item
                            ? "border-primary bg-primary-subtle font-semibold text-primary-subtle-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-foreground">
                  Size
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {BADGE_SIZES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSize(item)}
                      className={cn(
                        "cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors",
                        size === item
                          ? "border-primary bg-primary-subtle font-semibold text-primary-subtle-foreground"
                          : "border-border bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <label
                  htmlFor="badge-playground-label"
                  className="text-xs font-semibold text-foreground"
                >
                  Label
                </label>
                <input
                  id="badge-playground-label"
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </div>

              <div className="space-y-2 border-t border-border pt-3">
                <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                  <span>Status Dot (dot)</span>
                  <input
                    type="checkbox"
                    checked={dot}
                    onChange={(e) => setDot(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                  <span>Leading Icon</span>
                  <input
                    type="checkbox"
                    checked={withIcon}
                    onChange={(e) => setWithIcon(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                </label>
                <label className="flex cursor-pointer items-center justify-between text-xs text-body">
                  <span>Render as Link (&lt;a&gt;)</span>
                  <input
                    type="checkbox"
                    checked={asLink}
                    onChange={(e) => setAsLink(e.target.checked)}
                    className="size-4 accent-primary"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Variants */}
      <section className="space-y-4">
        <SectionHeading
          id="core-status"
          title="Semantic Variants"
          description="Core roles alongside semantic status and Volt highlight badges."
        />
        <PreviewCard
          title="Core & Semantic Statuses"
          code={CORE_STATUS_CODE}
          stageClassName="flex-col gap-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {CORE_VARIANTS.map((v) => (
              <div key={v} className="flex flex-col items-center gap-1.5">
                <Badge variant={v} className="capitalize">
                  {v}
                </Badge>
                <code className="font-mono text-[10px] text-muted-foreground">
                  {v}
                </code>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {STATUS_VARIANTS.map((v) => (
              <div key={v} className="flex flex-col items-center gap-1.5">
                <Badge variant={v} className="capitalize">
                  {v}
                </Badge>
                <code className="font-mono text-[10px] text-muted-foreground">
                  {v}
                </code>
              </div>
            ))}
          </div>
        </PreviewCard>
      </section>

      {/* Sizes */}
      <section className="space-y-4">
        <SectionHeading
          id="sizes"
          title="Sizes"
          description="Three structural sizes aligned to the 4px spacing grid with scaled padding, typography, icons, and dots."
        />
        <PreviewCard title="Size Scale" code={SIZES_CODE}>
          {BADGE_SIZES.map((s) => (
            <div key={s} className="flex flex-col items-center gap-1.5">
              <Badge size={s} dot>
                Size {s}
              </Badge>
              <code className="font-mono text-[10px] text-muted-foreground">
                {s}
              </code>
            </div>
          ))}
        </PreviewCard>
      </section>

      {/* Custom Category Hues via className */}
      <section className="space-y-4">
        <SectionHeading
          id="custom-hues"
          title="Custom Category Hues"
          description="Apply one-off category hues via className using utility tokens from src/index.css without bloating core variants."
        />
        <PreviewCard title="Token Overrides via className" code={CUSTOM_HUES_CODE}>
          {CUSTOM_HUE_EXAMPLES.map((hue) => (
            <Badge
              key={hue.label}
              variant="outline"
              dot
              className={hue.className}
            >
              {hue.label}
            </Badge>
          ))}
        </PreviewCard>
      </section>

      {/* Dot & Icons */}
      <section className="space-y-4">
        <SectionHeading
          id="dot-icons"
          title="Dot Indicators & Icons"
          description="Combine dot={true} for live status pills or pass Lucide icons directly."
        />
        <PreviewCard
          title="Status Dots & Icon Badges"
          code={DOT_ICONS_CODE}
          stageClassName="flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Badge variant="success" dot>
              Operational
            </Badge>
            <Badge variant="warning" dot>
              Degraded
            </Badge>
            <Badge variant="destructive" dot>
              Offline
            </Badge>
            <Badge variant="info" dot>
              Syncing
            </Badge>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Badge variant="success">
              <CheckCircle2 />
              Verified
            </Badge>
            <Badge variant="warning">
              <AlertTriangle />
              Review Required
            </Badge>
            <Badge variant="info">
              <Info />
              Beta
            </Badge>
            <Badge variant="highlight">
              <Sparkles />
              Featured
            </Badge>
          </div>
        </PreviewCard>
      </section>

      {/* Polymorphic Link Rendering */}
      <section className="space-y-4">
        <SectionHeading
          id="polymorphic"
          title="Interactive Link Rendering"
          description="Pass render={<a href='...' />} or render={<button type='button' />} to enable cursor, hover, active, and focus-visible states."
        />
        <PreviewCard title="Rendered as Anchor (<a>)" code={POLYMORPHIC_CODE}>
          <Badge
            variant="default"
            render={
              <a href="#polymorphic" onClick={(e) => e.preventDefault()} />
            }
          >
            Primary Link
            <ArrowUpRight />
          </Badge>
          <Badge
            variant="secondary"
            render={
              <a href="#polymorphic" onClick={(e) => e.preventDefault()} />
            }
          >
            Secondary Link
            <ArrowUpRight />
          </Badge>
          <Badge
            variant="outline"
            render={
              <a href="#polymorphic" onClick={(e) => e.preventDefault()} />
            }
          >
            Outline Link
            <ArrowUpRight />
          </Badge>
          <Badge
            variant="ghost"
            render={
              <a href="#polymorphic" onClick={(e) => e.preventDefault()} />
            }
          >
            Ghost Link
            <ArrowUpRight />
          </Badge>
          <Badge
            variant="destructive"
            render={
              <a href="#polymorphic" onClick={(e) => e.preventDefault()} />
            }
          >
            Destructive Link
            <ArrowUpRight />
          </Badge>
        </PreviewCard>
      </section>

      {/* API Reference */}
      <section className="space-y-4">
        <SectionHeading
          id="api"
          title="API Reference"
          description="Props accepted by the Badge component."
        />
        <PropsTable rows={BADGE_PROPS} />
      </section>
    </div>
  );
}
