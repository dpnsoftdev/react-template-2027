import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clock,
  MapPin,
  Package,
  PackageCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const BUYER_KPI_STATS = [
  {
    label: "Active Orders",
    value: "18",
    Icon: ShoppingBag,
    accent: "bg-info-subtle text-info-subtle-foreground",
  },
  {
    label: "In Transit",
    value: "9",
    Icon: Truck,
    accent: "bg-utility-indigo-subtle text-utility-indigo-foreground",
  },
  {
    label: "Delivered This Month",
    value: "42",
    Icon: PackageCheck,
    accent: "bg-success-subtle text-success-subtle-foreground",
  },
  {
    label: "Pending Confirmation",
    value: "3",
    Icon: Clock,
    accent: "bg-warning-subtle text-warning-subtle-foreground",
  },
] as const;

const RECENT_DELIVERIES = [
  {
    id: "TRK-2026-88412",
    carrier: "GHN Express",
    eta: "Dec 04, 2026",
    status: "info" as const,
    statusLabel: "In Transit",
  },
  {
    id: "TRK-2026-88413",
    carrier: "Viettel Post",
    eta: "Delivered Dec 01",
    status: "success" as const,
    statusLabel: "Delivered",
  },
  {
    id: "TRK-2026-88414",
    carrier: "J&T Express",
    eta: "Dec 06, 2026",
    status: "warning" as const,
    statusLabel: "Pending",
  },
] as const;

function BuyerOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="info">
            <ShoppingBag aria-hidden="true" />
            Buyer Workspace
          </Badge>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
            Buyer Overview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Track purchase orders, incoming deliveries, and shipment milestones.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            render={<Link to="/buyer/tracking" />}
            nativeButton={false}
          >
            <MapPin aria-hidden="true" />
            <span>Track Shipments</span>
          </Button>
          <Button render={<Link to="/buyer/orders" />} nativeButton={false}>
            <Package aria-hidden="true" />
            <span>View My Orders</span>
          </Button>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BUYER_KPI_STATS.map((stat) => {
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
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">
            Upcoming Deliveries
          </h3>
          <Button
            variant="link"
            size="sm"
            render={<Link to="/buyer/orders" />}
            nativeButton={false}
            className="h-auto text-xs"
          >
            See all orders
          </Button>
        </div>

        <div className="divide-y divide-border">
          {RECENT_DELIVERIES.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="font-mono font-medium text-foreground">
                  {item.id}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.carrier} · ETA: {item.eta}
                </p>
              </div>
              <Badge variant={item.status} dot>
                {item.statusLabel}
              </Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/overview")({
  component: BuyerOverviewPage,
});
