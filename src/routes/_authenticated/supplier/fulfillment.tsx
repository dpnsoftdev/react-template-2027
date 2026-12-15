import { createFileRoute } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const FULFILLMENT_QUEUE = [
  {
    orderId: "ORD-5102",
    buyer: "Pacific Retail Group",
    skuCount: 12,
    priority: "Express" as const,
    stage: "warning" as const,
    stageLabel: "Awaiting Pick",
  },
  {
    orderId: "ORD-5103",
    buyer: "Metro Supply Co.",
    skuCount: 6,
    priority: "Standard" as const,
    stage: "info" as const,
    stageLabel: "Packing",
  },
  {
    orderId: "ORD-5104",
    buyer: "Apex Electronics",
    skuCount: 24,
    priority: "Express" as const,
    stage: "success" as const,
    stageLabel: "Ready to Ship",
  },
  {
    orderId: "ORD-5105",
    buyer: "Horizon Hardware",
    skuCount: 4,
    priority: "Standard" as const,
    stage: "warning" as const,
    stageLabel: "Awaiting Pick",
  },
] as const;

function SupplierFulfillmentPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="success">
          <ClipboardCheck aria-hidden="true" />
          Supplier Workspace
        </Badge>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          Order Fulfillment
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Pick, pack, and stage incoming buyer orders before carrier dispatch.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-muted/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Line Items</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Fulfillment Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm text-body">
              {FULFILLMENT_QUEUE.map((row) => (
                <tr
                  key={row.orderId}
                  className="transition-colors hover:bg-muted/50"
                >
                  <td className="px-4 py-3.5 font-mono font-medium text-foreground">
                    {row.orderId}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-foreground">
                    {row.buyer}
                  </td>
                  <td className="px-4 py-3.5 tabular-nums">
                    {row.skuCount} SKUs
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge
                      variant={
                        row.priority === "Express" ? "highlight" : "secondary"
                      }
                      size="sm"
                    >
                      {row.priority}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge variant={row.stage} dot>
                      {row.stageLabel}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/supplier/fulfillment")({
  component: SupplierFulfillmentPage,
});
