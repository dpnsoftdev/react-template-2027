import {
  ArrowRight,
  Component,
  Layers,
  Palette,
  Sparkles,
  Terminal,
  Type,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CopyButton, DocPageHeader, SectionHeading } from "./DocPrimitives";

export function OverviewDocs({
  onNavigate,
}: {
  onNavigate: (sectionId: string) => void;
}) {
  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Overview"
        title="UI Design System"
        description="A centralized preview and documentation hub for all reusable UI primitives in src/components/ui, built with Tailwind CSS v4 semantic tokens, Base UI primitives, and CVA."
        badges={[
          { label: "Tailwind CSS v4", variant: "default" },
          { label: "Base UI", variant: "secondary" },
          { label: "Lucide Icons", variant: "outline" },
        ]}
      />

      {/* Component Gallery */}
      <section className="space-y-5">
        <SectionHeading
          id="components-gallery"
          title="Components in src/components/ui"
          description="Live previews of every primitive currently available in the repository. Select any card to open its full interactive playground, variants, and API reference."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {/* Button Card */}
          <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xs transition-colors hover:border-primary/40">
            <div className="flex min-h-40 flex-wrap items-center justify-center gap-2.5 border-b border-border bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-6">
              <Button size="sm">Primary</Button>
              <Button variant="secondary" size="sm">
                Secondary
              </Button>
              <Button variant="outline" size="sm">
                Outline
              </Button>
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">Button</h3>
                  <Badge variant="secondary">8 variants · 6 sizes</Badge>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Accessible action trigger built on{" "}
                  <code className="font-mono text-foreground">
                    @base-ui/react/button
                  </code>{" "}
                  with semantic variants, icon sizes, and focus/invalid states.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <code className="font-mono text-[11px] text-muted-foreground">
                  src/components/ui/button.tsx
                </code>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => onNavigate("button")}
                  className="h-auto text-xs"
                >
                  Open docs
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Badge Card */}
          <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xs transition-colors hover:border-primary/40">
            <div className="flex min-h-40 flex-wrap items-center justify-center gap-2 border-b border-border bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-6">
              <Badge>Default</Badge>
              <Badge variant="success" dot>
                Active
              </Badge>
              <Badge variant="warning" dot>
                Pending
              </Badge>
              <Badge variant="highlight">New</Badge>
              <Badge variant="info" dot>
                Syncing
              </Badge>
              <Badge
                variant="outline"
                dot
                className="border-utility-indigo-border bg-utility-indigo-subtle text-utility-indigo-foreground [&_[data-slot=badge-dot]]:bg-utility-indigo-solid"
              >
                Custom Hue
              </Badge>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">Badge</h3>
                  <Badge variant="secondary">9 variants · 3 sizes</Badge>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Compact status and label pill powered by{" "}
                  <code className="font-mono text-foreground">useRender</code>{" "}
                  with 9 semantic variants, 3 sizes, optional status dots, and
                  polymorphic rendering.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <code className="font-mono text-[11px] text-muted-foreground">
                  src/components/ui/badge.tsx
                </code>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => onNavigate("badge")}
                  className="h-auto text-xs"
                >
                  Open docs
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Table Card */}
          <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xs transition-colors hover:border-primary/40 md:col-span-2">
            <div className="flex min-h-40 items-center justify-center border-b border-border bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-6">
              <Table className="text-xs" containerClassName="max-w-xl shadow-2xs">
                <TableHeader>
                  <TableRow>
                    <TableHead className="h-9 px-3">Work order</TableHead>
                    <TableHead className="h-9 px-3">Asset</TableHead>
                    <TableHead className="h-9 px-3">Status</TableHead>
                    <TableHead className="h-9 px-3 text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="h-9 min-h-9">
                    <TableCell className="px-3 py-1.5 font-medium text-primary">
                      WO - 123124
                    </TableCell>
                    <TableCell className="px-3 py-1.5 text-foreground">
                      Gas Turbine 7HA.02
                    </TableCell>
                    <TableCell className="px-3 py-1.5">
                      <Badge variant="success" size="sm" dot>
                        Complete
                      </Badge>
                    </TableCell>
                    <TableCell className="px-3 py-1.5 text-right tabular-nums text-foreground">
                      $12,480.00
                    </TableCell>
                  </TableRow>
                  <TableRow data-state="selected" className="h-9 min-h-9">
                    <TableCell className="px-3 py-1.5 font-medium text-primary">
                      WO - 123125
                    </TableCell>
                    <TableCell className="px-3 py-1.5 text-foreground">
                      Steam Turbine ST-2
                    </TableCell>
                    <TableCell className="px-3 py-1.5">
                      <Badge variant="warning" size="sm" dot>
                        In progress
                      </Badge>
                    </TableCell>
                    <TableCell className="px-3 py-1.5 text-right tabular-nums text-foreground">
                      $8,215.50
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <div className="flex flex-1 flex-col justify-between gap-4 p-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">
                    Table & Data Table
                  </h3>
                  <Badge variant="secondary">HTML primitive · TanStack v9</Badge>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Pure semantic table parts paired with a composable{" "}
                  <code className="font-mono text-foreground">
                    @tanstack/react-table
                  </code>{" "}
                  v9 layer for sorting, selection, skeletons, and flush
                  pagination.
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <code className="font-mono text-[11px] text-muted-foreground">
                  src/components/ui/table.tsx · data-table/
                </code>
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => onNavigate("table")}
                  className="h-auto text-xs"
                >
                  Open docs
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foundations Quick Links */}
      <section className="space-y-5">
        <SectionHeading
          id="foundations-overview"
          title="Design Foundations"
          description="Semantic tokens defined in src/index.css with automatic Light and Dark mode support."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate("colors")}
            className="flex cursor-pointer flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-muted/40"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary-subtle text-primary-subtle-foreground">
              <Palette className="size-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-foreground">
                Colors & Tokens
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Evergreen brand, Volt highlight, semantic status, 8 charts, and
                15 utility hues.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("typography")}
            className="flex cursor-pointer flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-muted/40"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary-subtle text-primary-subtle-foreground">
              <Type className="size-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-foreground">
                Typography
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Inter Variable for UI text & headings and Roboto Mono Variable
                for code & tabular data.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("elevation")}
            className="flex cursor-pointer flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/40 hover:bg-muted/40"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary-subtle text-primary-subtle-foreground">
              <Layers className="size-4" />
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-foreground">
                Radius & Elevation
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                10px base radius scale, 6 elevation shadows, and accessible
                focus rings.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Adding Components Guide */}
      <section className="space-y-5">
        <SectionHeading
          id="adding-components"
          title="Adding New UI Components"
          description="Follow this workflow when adding new primitives to src/components/ui."
        />

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Terminal className="size-3.5" />
              <span>1. Add primitive</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Install a shadcn primitive or craft one in{" "}
              <code className="font-mono text-foreground">
                src/components/ui/
              </code>{" "}
              using semantic tokens.
            </p>
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/60 px-2.5 py-1.5">
              <code className="truncate font-mono text-[11px] text-foreground">
                pnpm dlx shadcn@latest add input
              </code>
              <CopyButton
                value="pnpm dlx shadcn@latest add input"
                label=""
                className="px-1.5"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Component className="size-3.5" />
              <span>2. Create doc page</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Add a doc section in{" "}
              <code className="font-mono text-foreground">
                src/features/ui-system/components/
              </code>{" "}
              reusing{" "}
              <code className="font-mono text-foreground">PreviewCard</code> and{" "}
              <code className="font-mono text-foreground">PropsTable</code>.
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" />
              <span>3. Register in sidebar</span>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Append one entry to{" "}
              <code className="font-mono text-foreground">
                src/features/ui-system/registry.tsx
              </code>{" "}
              — navigation, search, and TOC update automatically.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
