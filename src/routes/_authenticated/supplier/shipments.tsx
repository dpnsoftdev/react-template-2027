import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/Badge'

const DISPATCH_MANIFESTS = [
  {
    manifestId: 'DSP-2026-301',
    carrier: 'GHN Express',
    dock: 'Dock A2',
    parcels: 28,
    pickupTime: 'Today · 15:30',
    status: 'in-transit' as const,
    statusLabel: 'Loading',
  },
  {
    manifestId: 'DSP-2026-302',
    carrier: 'Viettel Post',
    dock: 'Dock B1',
    parcels: 16,
    pickupTime: 'Today · 16:45',
    status: 'pending' as const,
    statusLabel: 'Scheduled',
  },
  {
    manifestId: 'DSP-2026-303',
    carrier: 'DHL eCommerce',
    dock: 'Dock C4',
    parcels: 35,
    pickupTime: 'Today · 11:00',
    status: 'delivered' as const,
    statusLabel: 'Dispatched',
  },
] as const

function SupplierShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          <span className="i-lucide-truck text-xs" aria-hidden="true" />
          Supplier Workspace
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Dispatch &amp; Shipments
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Coordinate outbound carrier pickups, dock assignments, and shipment manifests.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {DISPATCH_MANIFESTS.map((manifest) => (
          <div key={manifest.manifestId} className="card-panel space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {manifest.manifestId}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{manifest.carrier}</p>
              </div>
              <Badge variant={manifest.status}>{manifest.statusLabel}</Badge>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span>Loading Bay</span>
                <strong className="text-slate-900">{manifest.dock}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Parcel Count</span>
                <strong className="text-slate-900 tabular-nums">
                  {manifest.parcels} packages
                </strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Pickup Window</span>
                <strong className="text-slate-900">{manifest.pickupTime}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/supplier/shipments')({
  component: SupplierShipmentsPage,
})
