import { useState } from "react";
import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/utils/cn";

import { DocPageHeader, SectionHeading } from "./DocPrimitives";

interface ColorToken {
  name: string;
  token: string;
  swatchClass: string;
  border?: boolean;
}

const BRAND_TOKENS: ColorToken[] = [
  {
    name: "Primary (Evergreen)",
    token: "bg-primary",
    swatchClass: "bg-primary",
  },
  {
    name: "Primary Hover",
    token: "bg-primary-hover",
    swatchClass: "bg-primary-hover",
  },
  {
    name: "Primary Subtle",
    token: "bg-primary-subtle",
    swatchClass: "bg-primary-subtle",
    border: true,
  },
  {
    name: "Highlight (Volt)",
    token: "bg-highlight",
    swatchClass: "bg-highlight",
    border: true,
  },
  {
    name: "Highlight Subtle",
    token: "bg-highlight-subtle",
    swatchClass: "bg-highlight-subtle",
    border: true,
  },
];

const SURFACE_TOKENS: ColorToken[] = [
  {
    name: "Background",
    token: "bg-background",
    swatchClass: "bg-background",
    border: true,
  },
  { name: "Card", token: "bg-card", swatchClass: "bg-card", border: true },
  {
    name: "Popover",
    token: "bg-popover",
    swatchClass: "bg-popover",
    border: true,
  },
  { name: "Muted", token: "bg-muted", swatchClass: "bg-muted", border: true },
  {
    name: "Secondary",
    token: "bg-secondary",
    swatchClass: "bg-secondary",
    border: true,
  },
  {
    name: "Accent",
    token: "bg-accent",
    swatchClass: "bg-accent",
    border: true,
  },
  {
    name: "Foreground",
    token: "text-foreground",
    swatchClass: "bg-foreground",
  },
  { name: "Body", token: "text-body", swatchClass: "bg-body" },
  {
    name: "Muted Foreground",
    token: "text-muted-foreground",
    swatchClass: "bg-muted-foreground",
  },
  {
    name: "Placeholder",
    token: "text-placeholder",
    swatchClass: "bg-placeholder",
  },
  {
    name: "Border",
    token: "border-border",
    swatchClass: "bg-border",
    border: true,
  },
  {
    name: "Input",
    token: "border-input",
    swatchClass: "bg-input",
    border: true,
  },
];

const STATUS_TOKENS: ColorToken[] = [
  {
    name: "Destructive",
    token: "bg-destructive",
    swatchClass: "bg-destructive",
  },
  {
    name: "Destructive Subtle",
    token: "bg-destructive-subtle",
    swatchClass: "bg-destructive-subtle",
    border: true,
  },
  { name: "Success", token: "bg-success", swatchClass: "bg-success" },
  {
    name: "Success Subtle",
    token: "bg-success-subtle",
    swatchClass: "bg-success-subtle",
    border: true,
  },
  { name: "Warning", token: "bg-warning", swatchClass: "bg-warning" },
  {
    name: "Warning Subtle",
    token: "bg-warning-subtle",
    swatchClass: "bg-warning-subtle",
    border: true,
  },
  { name: "Info", token: "bg-info", swatchClass: "bg-info" },
  {
    name: "Info Subtle",
    token: "bg-info-subtle",
    swatchClass: "bg-info-subtle",
    border: true,
  },
];

const CHART_TOKENS: ColorToken[] = [
  { name: "Chart 1 · Teal", token: "bg-chart-1", swatchClass: "bg-chart-1" },
  { name: "Chart 2 · Orange", token: "bg-chart-2", swatchClass: "bg-chart-2" },
  { name: "Chart 3 · Blue", token: "bg-chart-3", swatchClass: "bg-chart-3" },
  { name: "Chart 4 · Volt", token: "bg-chart-4", swatchClass: "bg-chart-4" },
  { name: "Chart 5 · Fuchsia", token: "bg-chart-5", swatchClass: "bg-chart-5" },
  { name: "Chart 6 · Green", token: "bg-chart-6", swatchClass: "bg-chart-6" },
  { name: "Chart 7 · Indigo", token: "bg-chart-7", swatchClass: "bg-chart-7" },
  { name: "Chart 8 · Pink", token: "bg-chart-8", swatchClass: "bg-chart-8" },
];

const UTILITY_HUES = [
  {
    name: "gray",
    subtle: "bg-utility-gray-subtle",
    border: "border-utility-gray-border",
    text: "text-utility-gray-foreground",
    solid: "bg-utility-gray-solid",
  },
  {
    name: "evergreen",
    subtle: "bg-utility-evergreen-subtle",
    border: "border-utility-evergreen-border",
    text: "text-utility-evergreen-foreground",
    solid: "bg-utility-evergreen-solid",
  },
  {
    name: "volt",
    subtle: "bg-utility-volt-subtle",
    border: "border-utility-volt-border",
    text: "text-utility-volt-foreground",
    solid: "bg-utility-volt-solid",
  },
  {
    name: "red",
    subtle: "bg-utility-red-subtle",
    border: "border-utility-red-border",
    text: "text-utility-red-foreground",
    solid: "bg-utility-red-solid",
  },
  {
    name: "orange",
    subtle: "bg-utility-orange-subtle",
    border: "border-utility-orange-border",
    text: "text-utility-orange-foreground",
    solid: "bg-utility-orange-solid",
  },
  {
    name: "amber",
    subtle: "bg-utility-amber-subtle",
    border: "border-utility-amber-border",
    text: "text-utility-amber-foreground",
    solid: "bg-utility-amber-solid",
  },
  {
    name: "yellow",
    subtle: "bg-utility-yellow-subtle",
    border: "border-utility-yellow-border",
    text: "text-utility-yellow-foreground",
    solid: "bg-utility-yellow-solid",
  },
  {
    name: "green",
    subtle: "bg-utility-green-subtle",
    border: "border-utility-green-border",
    text: "text-utility-green-foreground",
    solid: "bg-utility-green-solid",
  },
  {
    name: "teal",
    subtle: "bg-utility-teal-subtle",
    border: "border-utility-teal-border",
    text: "text-utility-teal-foreground",
    solid: "bg-utility-teal-solid",
  },
  {
    name: "sky",
    subtle: "bg-utility-sky-subtle",
    border: "border-utility-sky-border",
    text: "text-utility-sky-foreground",
    solid: "bg-utility-sky-solid",
  },
  {
    name: "blue",
    subtle: "bg-utility-blue-subtle",
    border: "border-utility-blue-border",
    text: "text-utility-blue-foreground",
    solid: "bg-utility-blue-solid",
  },
  {
    name: "indigo",
    subtle: "bg-utility-indigo-subtle",
    border: "border-utility-indigo-border",
    text: "text-utility-indigo-foreground",
    solid: "bg-utility-indigo-solid",
  },
  {
    name: "purple",
    subtle: "bg-utility-purple-subtle",
    border: "border-utility-purple-border",
    text: "text-utility-purple-foreground",
    solid: "bg-utility-purple-solid",
  },
  {
    name: "fuchsia",
    subtle: "bg-utility-fuchsia-subtle",
    border: "border-utility-fuchsia-border",
    text: "text-utility-fuchsia-foreground",
    solid: "bg-utility-fuchsia-solid",
  },
  {
    name: "pink",
    subtle: "bg-utility-pink-subtle",
    border: "border-utility-pink-border",
    text: "text-utility-pink-foreground",
    solid: "bg-utility-pink-solid",
  },
] as const;

function SwatchGrid({ tokens }: { tokens: ColorToken[] }) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopy = async (token: string) => {
    try {
      await navigator.clipboard.writeText(token);
      setCopiedToken(token);
      window.setTimeout(() => {
        setCopiedToken((curr) => (curr === token ? null : curr));
      }, 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {tokens.map((item) => {
        const isCopied = copiedToken === item.token;
        return (
          <button
            key={item.token}
            type="button"
            onClick={() => handleCopy(item.token)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-card text-left transition-all hover:border-primary/40 hover:shadow-xs"
          >
            <div
              className={cn(
                "relative h-14 w-full",
                item.swatchClass,
                item.border && "border-b border-border",
              )}
            >
              {isCopied && (
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium text-foreground shadow-xs">
                  <Check className="size-3 text-success" />
                  Copied
                </span>
              )}
            </div>
            <div className="space-y-0.5 p-2.5">
              <div className="truncate text-xs font-medium text-foreground">
                {item.name}
              </div>
              <code className="block truncate font-mono text-[11px] text-muted-foreground">
                {item.token}
              </code>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function ColorsDocs() {
  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Foundations"
        title="Colors & Semantic Tokens"
        description="Semantic color roles mapped to CSS custom properties in src/index.css. Toggle Dark Mode in the top bar to inspect both Light and Dark token values. Click any swatch to copy its Tailwind class."
        filePath="src/index.css"
        badges={[
          { label: "Light & Dark", variant: "default" },
          { label: "CSS Variables", variant: "secondary" },
        ]}
      />

      <section className="space-y-4">
        <SectionHeading
          id="brand-colors"
          title="Brand · Evergreen & Volt"
          description="Primary brand actions use Evergreen; Volt is reserved for high-visibility highlights and accents."
        />
        <SwatchGrid tokens={BRAND_TOKENS} />
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="surface-colors"
          title="Base, Surfaces & Neutrals"
          description="Core canvas backgrounds, elevated surfaces, typography roles, and borders."
        />
        <SwatchGrid tokens={SURFACE_TOKENS} />
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="status-colors"
          title="Semantic Status"
          description="Consistent feedback colors paired with high-contrast subtle surfaces."
        />
        <SwatchGrid tokens={STATUS_TOKENS} />
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="chart-colors"
          title="Chart Palette (1 → 8)"
          description="Eight distinct hues calibrated for multi-series data visualizations."
        />
        <SwatchGrid tokens={CHART_TOKENS} />
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="utility-hues"
          title="Utility Hues (15 × 4 Roles)"
          description="Each hue provides subtle, border, foreground, and solid roles used by badges, tags, and category indicators."
        />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {UTILITY_HUES.map((hue) => (
            <div
              key={hue.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-3"
            >
              <div className="flex items-center gap-2.5">
                <span className={cn("size-3 rounded-full", hue.solid)} />
                <span className="font-mono text-xs font-medium text-foreground capitalize">
                  {hue.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                    hue.subtle,
                    hue.border,
                    hue.text,
                  )}
                >
                  <span className={cn("size-1.5 rounded-full", hue.solid)} />
                  Sample
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const TYPE_SCALE = [
  {
    label: "Display / H1",
    classes: "text-4xl font-bold tracking-tight text-foreground",
    meta: "36px · Bold · tracking-tight",
    sample: "Design Systems at Scale",
  },
  {
    label: "Heading 2",
    classes: "text-2xl font-semibold tracking-tight text-foreground",
    meta: "24px · Semibold · tracking-tight",
    sample: "Component Architecture",
  },
  {
    label: "Heading 3",
    classes: "text-xl font-semibold tracking-tight text-foreground",
    meta: "20px · Semibold",
    sample: "Interactive Variants",
  },
  {
    label: "Heading 4",
    classes: "text-base font-semibold text-foreground",
    meta: "16px · Semibold",
    sample: "Section Subheading",
  },
  {
    label: "Body",
    classes: "text-sm leading-relaxed text-body",
    meta: "14px · Regular · text-body",
    sample:
      "Consistent typography creates visual hierarchy and makes interfaces effortless to scan across dense dashboards and forms.",
  },
  {
    label: "Muted / Caption",
    classes: "text-xs leading-normal text-muted-foreground",
    meta: "12px · Regular · text-muted-foreground",
    sample: "Helper text, timestamps, metadata, and secondary hints.",
  },
  {
    label: "Monospace",
    classes: "font-mono text-xs text-foreground",
    meta: "Roboto Mono Variable · 12px",
    sample: 'import { Button } from "@/components/ui/button"; // 0123456789',
  },
];

export function TypographyDocs() {
  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Foundations"
        title="Typography"
        description="Self-hosted variable fonts loaded via Fontsource: Inter Variable for UI copy and headings, paired with Roboto Mono Variable for code snippets and tabular identifiers."
        filePath="src/index.css"
        badges={[
          { label: "Inter Variable", variant: "default" },
          { label: "Roboto Mono Variable", variant: "secondary" },
        ]}
      />

      <section className="space-y-4">
        <SectionHeading
          id="font-families"
          title="Font Families"
          description="Registered under Tailwind CSS v4 @theme inline as font-sans, font-heading, and font-mono."
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <Badge variant="default">font-sans</Badge>
              <code className="font-mono text-xs text-muted-foreground">
                --font-sans
              </code>
            </div>
            <div className="text-4xl font-semibold tracking-tight text-foreground">
              Aa Bb Cc 123
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Inter Variable — Primary UI typeface for headings, controls,
              tables, and body copy.
            </p>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <Badge variant="secondary">font-mono</Badge>
              <code className="font-mono text-xs text-muted-foreground">
                --font-mono
              </code>
            </div>
            <div className="font-mono text-3xl font-medium tracking-tight text-foreground">
              Aa Bb Cc 0123
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Roboto Mono Variable — Monospaced typeface for tokens, code
              blocks, IDs, and API references.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="type-scale"
          title="Type Scale"
          description="Recommended text sizes and semantic color roles."
        />
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {TYPE_SCALE.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-8"
            >
              <div className="w-44 shrink-0 space-y-0.5">
                <div className="text-xs font-semibold text-foreground">
                  {row.label}
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {row.meta}
                </div>
              </div>
              <div className={cn("min-w-0 flex-1", row.classes)}>
                {row.sample}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const RADII = [
  { name: "rounded-none", value: "0px", className: "rounded-none" },
  { name: "rounded-sm", value: "6px", className: "rounded-sm" },
  { name: "rounded-md", value: "8px", className: "rounded-md" },
  { name: "rounded-lg", value: "10px (base)", className: "rounded-lg" },
  { name: "rounded-xl", value: "14px", className: "rounded-xl" },
  { name: "rounded-full", value: "9999px", className: "rounded-full" },
];

const SHADOWS = [
  { name: "shadow-2xs", className: "shadow-2xs" },
  { name: "shadow-xs", className: "shadow-xs" },
  { name: "shadow-sm", className: "shadow-sm" },
  { name: "shadow-md", className: "shadow-md" },
  { name: "shadow-lg", className: "shadow-lg" },
  { name: "shadow-xl", className: "shadow-xl" },
];

export function ElevationDocs() {
  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Foundations"
        title="Radius & Elevation"
        description="Border radius tokens derived from --radius: 10px, paired with subtle shadows and focus rings matching Figma effect styles."
        filePath="src/index.css"
        badges={[
          { label: "Base Radius 10px", variant: "secondary" },
          { label: "4px Spacing Grid", variant: "outline" },
        ]}
      />

      <section className="space-y-4">
        <SectionHeading
          id="border-radius"
          title="Border Radius"
          description="Consistent curvature from sharp edges to full pill badges."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
          {RADII.map((r) => (
            <div
              key={r.name}
              className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div
                className={cn(
                  "size-16 border-2 border-primary bg-primary-subtle",
                  r.className,
                )}
              />
              <div className="text-center">
                <code className="block font-mono text-xs font-medium text-foreground">
                  {r.name}
                </code>
                <span className="text-[11px] text-muted-foreground">
                  {r.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="shadows"
          title="Elevation Shadows"
          description="Six elevation tiers for controls, cards, dropdowns, and dialogs."
        />
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          {SHADOWS.map((s) => (
            <div
              key={s.name}
              className={cn(
                "flex h-24 flex-col items-center justify-center gap-1 rounded-xl border border-border bg-card",
                s.className,
              )}
            >
              <code className="font-mono text-xs font-medium text-foreground">
                {s.name}
              </code>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeading
          id="focus-rings"
          title="Focus Rings"
          description="Keyboard focus indicators for standard and destructive/invalid controls."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
            <div className="flex h-10 w-44 items-center justify-center rounded-md border border-ring bg-background text-xs font-medium text-foreground ring-3 ring-ring/50">
              Standard Focus Ring
            </div>
            <code className="font-mono text-xs text-muted-foreground">
              ring-3 ring-ring/50 border-ring
            </code>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card p-6">
            <div className="flex h-10 w-44 items-center justify-center rounded-md border border-destructive bg-background text-xs font-medium text-foreground ring-3 ring-destructive/20 dark:ring-destructive/40">
              Invalid / Destructive Ring
            </div>
            <code className="font-mono text-xs text-muted-foreground">
              ring-3 ring-destructive/20 border-destructive
            </code>
          </div>
        </div>
      </section>
    </div>
  );
}
