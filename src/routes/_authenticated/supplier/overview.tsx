import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ClipboardCheck,
  Gauge,
  Package,
  Truck,
  Warehouse,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const SUPPLIER_KPI_STATS = [
  {
    label: "Orders to Fulfill",
    value: "34",
    Icon: ClipboardCheck,
    accent: "bg-warning-subtle text-warning-subtle-foreground",
  },
  {
    label: "Packed & Ready",
    value: "19",
    Icon: Package,
    accent: "bg-info-subtle text-info-subtle-foreground",
  },
  {
    label: "Dispatched Today",
    value: "51",
    Icon: Truck,
    accent: "bg-success-subtle text-success-subtle-foreground",
  },
  {
    label: "On-Time SLA",
    value: "98.4%",
    Icon: Gauge,
    accent: "bg-utility-indigo-subtle text-utility-indigo-foreground",
  },
] as const;

const WAREHOUSE_SUMMARY = [
  {
    warehouse: "Ho Chi Minh Central Hub",
    pendingPick: 14,
    readyForCarrier: 8,
    cutoff: "17:00 ICT",
  },
  {
    warehouse: "Ha Noi North Depot",
    pendingPick: 11,
    readyForCarrier: 6,
    cutoff: "16:30 ICT",
  },
  {
    warehouse: "Da Nang Coastal Facility",
    pendingPick: 9,
    readyForCarrier: 5,
    cutoff: "17:30 ICT",
  },
] as const;

function SupplierOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="success">
            <Warehouse aria-hidden="true" />
            Supplier Workspace
          </Badge>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            Supplier Overview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor fulfillment backlog, packing readiness, and outbound carrier
            handoffs.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            render={<Link to="/supplier/shipments" />}
            nativeButton={false}
          >
            <Truck aria-hidden="true" />
            <span>Dispatch Board</span>
          </Button>
          <Button
            render={<Link to="/supplier/fulfillment" />}
            nativeButton={false}
          >
            <ClipboardCheck aria-hidden="true" />
            <span>Open Fulfillment Queue</span>
          </Button>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUPPLIER_KPI_STATS.map((stat) => {
          const Icon = stat.Icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs"
            >
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${stat.accent}`}
              >
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-2xl font-bold tabular-nums text-foreground">
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs">
        <h3 className="mb-4 text-base font-semibold text-foreground">
          Warehouse Readiness
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WAREHOUSE_SUMMARY.map((hub) => (
            <div
              key={hub.warehouse}
              className="space-y-2 rounded-lg border border-border bg-muted/60 p-4"
            >
              <p className="text-sm font-semibold text-foreground">
                {hub.warehouse}
              </p>
              <div className="flex items-center justify-between text-xs text-body">
                <span>Pending Pick</span>
                <strong className="tabular-nums text-foreground">
                  {hub.pendingPick}
                </strong>
              </div>
              <div className="flex items-center justify-between text-xs text-body">
                <span>Ready for Carrier</span>
                <strong className="tabular-nums text-foreground">
                  {hub.readyForCarrier}
                </strong>
              </div>
              <Separator className="my-1" />
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Next Cutoff</span>
                <span className="font-medium text-foreground">
                  {hub.cutoff}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/supplier/overview")({
  component: SupplierOverviewPage,
});
