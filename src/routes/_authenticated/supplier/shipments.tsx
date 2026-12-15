import { createFileRoute } from "@tanstack/react-router";
import { Truck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const DISPATCH_MANIFESTS = [
  {
    manifestId: "DSP-2026-301",
    carrier: "GHN Express",
    dock: "Dock A2",
    parcels: 28,
    pickupTime: "Today · 15:30",
    status: "info" as const,
    statusLabel: "Loading",
  },
  {
    manifestId: "DSP-2026-302",
    carrier: "Viettel Post",
    dock: "Dock B1",
    parcels: 16,
    pickupTime: "Today · 16:45",
    status: "warning" as const,
    statusLabel: "Scheduled",
  },
  {
    manifestId: "DSP-2026-303",
    carrier: "DHL eCommerce",
    dock: "Dock C4",
    parcels: 35,
    pickupTime: "Today · 11:00",
    status: "success" as const,
    statusLabel: "Dispatched",
  },
] as const;

function SupplierShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="success">
          <Truck aria-hidden="true" />
          Supplier Workspace
        </Badge>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          Dispatch &amp; Shipments
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Coordinate outbound carrier pickups, dock assignments, and shipment
          manifests.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DISPATCH_MANIFESTS.map((manifest) => (
          <div
            key={manifest.manifestId}
            className="space-y-3 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-sm font-semibold text-foreground">
                  {manifest.manifestId}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {manifest.carrier}
                </p>
              </div>
              <Badge variant={manifest.status} dot>
                {manifest.statusLabel}
              </Badge>
            </div>

            <Separator />

            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex items-center justify-between">
                <span>Loading Bay</span>
                <strong className="text-foreground">{manifest.dock}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Parcel Count</span>
                <strong className="tabular-nums text-foreground">
                  {manifest.parcels} packages
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Pickup Window</span>
                <strong className="text-foreground">
                  {manifest.pickupTime}
                </strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/supplier/shipments")({
  component: SupplierShipmentsPage,
});
