import { useState, type ReactNode } from "react";
import { Check, Code2, Copy, Eye, FileCode2 } from "lucide-react";

import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

export function CopyButton({
  value,
  label = "Copy",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored when clipboard API is unavailable
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleCopy}
      className={cn(
        "h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="size-3.5 text-success" />
          <span className="text-success">Copied</span>
        </>
      ) : (
        <>
          <Copy className="size-3.5" />
          <span>{label}</span>
        </>
      )}
    </Button>
  );
}

export function DocPageHeader({
  category,
  title,
  description,
  filePath,
  importCode,
  badges,
}: {
  category: string;
  title: string;
  description: string;
  filePath?: string;
  importCode?: string;
  badges?: Array<{
    label: string;
    variant?: BadgeVariant;
  }>;
}) {
  return (
    <header className="space-y-4 border-b border-border pb-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold tracking-wider text-primary uppercase">
          {category}
        </span>
        {badges?.map((badge) => (
          <Badge key={badge.label} variant={badge.variant ?? "secondary"}>
            {badge.label}
          </Badge>
        ))}
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-body">
          {description}
        </p>
      </div>

      {(filePath || importCode) && (
        <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
          {filePath && (
            <div className="inline-flex w-fit items-center gap-1.5 rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground">
              <FileCode2 className="size-3.5 text-primary" />
              <span>{filePath}</span>
            </div>
          )}
          {importCode && (
            <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-md border border-border bg-card py-0.5 pr-1 pl-2.5">
              <code className="truncate font-mono text-xs text-foreground">
                {importCode}
              </code>
              <CopyButton value={importCode} label="Copy" />
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <div id={id} className="scroll-mt-20 space-y-1">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

export function PreviewCard({
  title,
  description,
  code,
  children,
  headerActions,
  stageClassName,
}: {
  title?: string;
  description?: string;
  code: string;
  children: ReactNode;
  headerActions?: ReactNode;
  stageClassName?: string;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="min-w-0">
          {title && (
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
          )}
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {headerActions}
          <div
            role="tablist"
            aria-label="Preview mode"
            className="inline-flex items-center rounded-lg border border-border bg-background p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              onClick={() => setTab("preview")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                tab === "preview"
                  ? "bg-secondary text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Eye className="size-3.5" />
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              onClick={() => setTab("code")}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                tab === "code"
                  ? "bg-secondary text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Code2 className="size-3.5" />
              Code
            </button>
          </div>
          <CopyButton value={code} />
        </div>
      </div>

      {tab === "preview" ? (
        <div
          className={cn(
            "relative flex min-h-36 flex-wrap items-center justify-center gap-3 p-6 sm:p-8",
            "bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]",
            stageClassName,
          )}
        >
          {children}
        </div>
      ) : (
        <div className="overflow-x-auto bg-muted/40 p-4 sm:p-5">
          <pre className="font-mono text-xs leading-6 text-foreground">
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  );
}

export interface PropRow {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
  required?: boolean;
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xs">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/60 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              <th className="px-4 py-3">Prop</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Default</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => (
              <tr
                key={row.name}
                className="align-top transition-colors hover:bg-muted/40"
              >
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                  <span className="font-semibold text-primary">{row.name}</span>
                  {row.required && (
                    <span className="ml-1 text-destructive" title="Required">
                      *
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">
                  <code className="rounded bg-secondary px-1.5 py-0.5 text-[11px] break-words">
                    {row.type}
                  </code>
                </td>
                <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-muted-foreground">
                  {row.defaultValue ? (
                    <code className="rounded border border-border bg-muted px-1.5 py-0.5 text-[11px]">
                      {row.defaultValue}
                    </code>
                  ) : (
                    <span>—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs leading-relaxed text-body">
                  {row.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
