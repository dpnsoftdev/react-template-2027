import { createFileRoute, Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/Badge'

const BUYER_KPI_STATS = [
  {
    label: 'Active Orders',
    value: '18',
    icon: 'i-lucide-shopping-bag',
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    label: 'In Transit',
    value: '9',
    icon: 'i-lucide-truck',
    accent: 'text-indigo-600 bg-indigo-50',
  },
  {
    label: 'Delivered This Month',
    value: '42',
    icon: 'i-lucide-package-check',
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    label: 'Pending Confirmation',
    value: '3',
    icon: 'i-lucide-clock',
    accent: 'text-amber-600 bg-amber-50',
  },
] as const

const RECENT_DELIVERIES = [
  {
    id: 'TRK-2026-88412',
    carrier: 'GHN Express',
    eta: 'Dec 04, 2026',
    status: 'in-transit' as const,
    statusLabel: 'In Transit',
  },
  {
    id: 'TRK-2026-88413',
    carrier: 'Viettel Post',
    eta: 'Delivered Dec 01',
    status: 'delivered' as const,
    statusLabel: 'Delivered',
  },
  {
    id: 'TRK-2026-88414',
    carrier: 'J&T Express',
    eta: 'Dec 06, 2026',
    status: 'pending' as const,
    statusLabel: 'Pending',
  },
] as const

function BuyerOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
            <span className="i-lucide-shopping-bag text-xs" aria-hidden="true" />
            Buyer Workspace
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Buyer Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track purchase orders, incoming deliveries, and shipment milestones.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/buyer/tracking"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <span className="i-lucide-map-pin text-base" aria-hidden="true" />
            <span>Track Shipments</span>
          </Link>
          <Link to="/buyer/orders" className="btn-primary">
            <span className="i-lucide-package text-base" aria-hidden="true" />
            <span>View My Orders</span>
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BUYER_KPI_STATS.map((stat) => (
          <div key={stat.label} className="card-panel flex items-center gap-4">
            <div
              className={`h-11 w-11 rounded-lg flex items-center justify-center ${stat.accent}`}
            >
              <span className={`${stat.icon} text-xl`} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="mt-0.5 text-2xl font-bold tabular-nums text-slate-900">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="card-panel">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-slate-900">
            Upcoming Deliveries
          </h3>
          <Link
            to="/buyer/orders"
            className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            See all orders
          </Link>
        </div>

        <div className="divide-y divide-slate-200">
          {RECENT_DELIVERIES.map((item) => (
            <div
              key={item.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
            >
              <div>
                <p className="font-mono font-medium text-slate-900">{item.id}</p>
                <p className="text-xs text-slate-500">
                  {item.carrier} · ETA: {item.eta}
                </p>
              </div>
              <Badge variant={item.status}>{item.statusLabel}</Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/buyer/overview')({
  component: BuyerOverviewPage,
})
