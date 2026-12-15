import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const TRACKED_SHIPMENTS = [
  {
    trackingNumber: "TRK-2026-88412",
    carrier: "GHN Express",
    origin: "Binh Duong Hub",
    destination: "Ho Chi Minh City, VN",
    eta: "Dec 04, 2026",
    status: "info" as const,
    statusLabel: "In Transit",
    checkpoints: [
      { label: "Order Confirmed", time: "Dec 01 · 09:15", done: true },
      { label: "Picked Up by Carrier", time: "Dec 01 · 16:40", done: true },
      { label: "Arrived at Regional Hub", time: "Dec 02 · 07:30", done: true },
      { label: "Out for Delivery", time: "Estimated Dec 04", done: false },
    ],
  },
  {
    trackingNumber: "TRK-2026-88416",
    carrier: "DHL eCommerce",
    origin: "Ha Noi Distribution Center",
    destination: "Hai Phong, VN",
    eta: "Dec 03, 2026",
    status: "info" as const,
    statusLabel: "In Transit",
    checkpoints: [
      { label: "Order Confirmed", time: "Nov 30 · 14:10", done: true },
      { label: "Picked Up by Carrier", time: "Dec 01 · 08:20", done: true },
      {
        label: "Departed Sorting Facility",
        time: "Dec 02 · 06:15",
        done: true,
      },
      { label: "Final Mile Delivery", time: "Estimated Dec 03", done: false },
    ],
  },
] as const;

function BuyerTrackingPage() {
  return (
    <div className="space-y-6">
      <div>
        <Badge variant="info">
          <MapPin aria-hidden="true" />
          Buyer Workspace
        </Badge>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          Shipment Tracking
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Live carrier milestones and transit updates for your active shipments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {TRACKED_SHIPMENTS.map((shipment) => (
          <div
            key={shipment.trackingNumber}
            className="space-y-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-2xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm font-semibold text-foreground">
                  {shipment.trackingNumber}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {shipment.carrier} · {shipment.origin} →{" "}
                  {shipment.destination}
                </p>
              </div>
              <Badge variant={shipment.status} dot>
                {shipment.statusLabel}
              </Badge>
            </div>

            <ol className="ml-1.5 space-y-3 border-l-2 border-border pl-4">
              {shipment.checkpoints.map((step) => (
                <li key={step.label} className="relative">
                  <span
                    className={
                      step.done
                        ? "absolute -left-5.5 top-1 size-2.5 rounded-full bg-primary ring-4 ring-card"
                        : "absolute -left-5.5 top-1 size-2.5 rounded-full bg-muted-foreground/30 ring-4 ring-card"
                    }
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-foreground">
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.time}</p>
                </li>
              ))}
            </ol>

            <Separator />

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Estimated Delivery</span>
              <span className="font-medium text-foreground">
                {shipment.eta}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/tracking")({
  component: BuyerTrackingPage,
});
