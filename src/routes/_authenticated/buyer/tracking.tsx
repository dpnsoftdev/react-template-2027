import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/Badge'

const TRACKED_SHIPMENTS = [
  {
    trackingNumber: 'TRK-2026-88412',
    carrier: 'GHN Express',
    origin: 'Binh Duong Hub',
    destination: 'Ho Chi Minh City, VN',
    eta: 'Dec 04, 2026',
    status: 'in-transit' as const,
    statusLabel: 'In Transit',
    checkpoints: [
      { label: 'Order Confirmed', time: 'Dec 01 · 09:15', done: true },
      { label: 'Picked Up by Carrier', time: 'Dec 01 · 16:40', done: true },
      { label: 'Arrived at Regional Hub', time: 'Dec 02 · 07:30', done: true },
      { label: 'Out for Delivery', time: 'Estimated Dec 04', done: false },
    ],
  },
  {
    trackingNumber: 'TRK-2026-88416',
    carrier: 'DHL eCommerce',
    origin: 'Ha Noi Distribution Center',
    destination: 'Hai Phong, VN',
    eta: 'Dec 03, 2026',
    status: 'in-transit' as const,
    statusLabel: 'In Transit',
    checkpoints: [
      { label: 'Order Confirmed', time: 'Nov 30 · 14:10', done: true },
      { label: 'Picked Up by Carrier', time: 'Dec 01 · 08:20', done: true },
      { label: 'Departed Sorting Facility', time: 'Dec 02 · 06:15', done: true },
      { label: 'Final Mile Delivery', time: 'Estimated Dec 03', done: false },
    ],
  },
] as const

function BuyerTrackingPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
          <span className="i-lucide-map-pin text-xs" aria-hidden="true" />
          Buyer Workspace
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Shipment Tracking
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Live carrier milestones and transit updates for your active shipments.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {TRACKED_SHIPMENTS.map((shipment) => (
          <div key={shipment.trackingNumber} className="card-panel space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm font-semibold text-slate-900">
                  {shipment.trackingNumber}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {shipment.carrier} · {shipment.origin} → {shipment.destination}
                </p>
              </div>
              <Badge variant={shipment.status}>{shipment.statusLabel}</Badge>
            </div>

            <ol className="space-y-3 border-l-2 border-slate-200 pl-4 ml-1.5">
              {shipment.checkpoints.map((step) => (
                <li key={step.label} className="relative">
                  <span
                    className={
                      step.done
                        ? 'absolute -left-5.5 top-1 h-2.5 w-2.5 rounded-full bg-blue-600 ring-4 ring-white'
                        : 'absolute -left-5.5 top-1 h-2.5 w-2.5 rounded-full bg-slate-300 ring-4 ring-white'
                    }
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-slate-800">{step.label}</p>
                  <p className="text-xs text-slate-500">{step.time}</p>
                </li>
              ))}
            </ol>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Estimated Delivery</span>
              <span className="font-medium text-slate-900">{shipment.eta}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/buyer/tracking')({
  component: BuyerTrackingPage,
})
