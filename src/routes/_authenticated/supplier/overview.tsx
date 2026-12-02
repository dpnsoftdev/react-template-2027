import { createFileRoute, Link } from '@tanstack/react-router'

const SUPPLIER_KPI_STATS = [
  {
    label: 'Orders to Fulfill',
    value: '34',
    icon: 'i-lucide-clipboard-check',
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    label: 'Packed & Ready',
    value: '19',
    icon: 'i-lucide-package',
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    label: 'Dispatched Today',
    value: '51',
    icon: 'i-lucide-truck',
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    label: 'On-Time SLA',
    value: '98.4%',
    icon: 'i-lucide-gauge',
    accent: 'text-indigo-600 bg-indigo-50',
  },
] as const

const WAREHOUSE_SUMMARY = [
  {
    warehouse: 'Ho Chi Minh Central Hub',
    pendingPick: 14,
    readyForCarrier: 8,
    cutoff: '17:00 ICT',
  },
  {
    warehouse: 'Ha Noi North Depot',
    pendingPick: 11,
    readyForCarrier: 6,
    cutoff: '16:30 ICT',
  },
  {
    warehouse: 'Da Nang Coastal Facility',
    pendingPick: 9,
    readyForCarrier: 5,
    cutoff: '17:30 ICT',
  },
] as const

function SupplierOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <span className="i-lucide-warehouse text-xs" aria-hidden="true" />
            Supplier Workspace
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Supplier Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor fulfillment backlog, packing readiness, and outbound carrier handoffs.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/supplier/shipments"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <span className="i-lucide-truck text-base" aria-hidden="true" />
            <span>Dispatch Board</span>
          </Link>
          <Link to="/supplier/fulfillment" className="btn-primary">
            <span className="i-lucide-clipboard-check text-base" aria-hidden="true" />
            <span>Open Fulfillment Queue</span>
          </Link>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SUPPLIER_KPI_STATS.map((stat) => (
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
        <h3 className="text-base font-semibold text-slate-900 mb-4">
          Warehouse Readiness
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WAREHOUSE_SUMMARY.map((hub) => (
            <div
              key={hub.warehouse}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-2"
            >
              <p className="text-sm font-semibold text-slate-900">{hub.warehouse}</p>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Pending Pick</span>
                <strong className="text-slate-900 tabular-nums">{hub.pendingPick}</strong>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Ready for Carrier</span>
                <strong className="text-slate-900 tabular-nums">
                  {hub.readyForCarrier}
                </strong>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-200">
                <span>Next Cutoff</span>
                <span>{hub.cutoff}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/supplier/overview')({
  component: SupplierOverviewPage,
})
