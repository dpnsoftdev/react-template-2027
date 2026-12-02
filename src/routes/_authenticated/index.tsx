import { createFileRoute, Link } from '@tanstack/react-router'

const OVERVIEW_STATS = [
  {
    label: 'Active Shipments',
    value: '128',
    icon: 'i-lucide-truck',
    accent: 'text-blue-600 bg-blue-50',
  },
  {
    label: 'Pending Dispatch',
    value: '24',
    icon: 'i-lucide-clock',
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    label: 'Delivered Today',
    value: '64',
    icon: 'i-lucide-package-check',
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    label: 'Cancelled',
    value: '5',
    icon: 'i-lucide-x-circle',
    accent: 'text-rose-600 bg-rose-50',
  },
] as const

function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor shipment statuses and jump into live order operations.
          </p>
        </div>

        <Link to="/orders" className="btn-primary">
          <span className="i-lucide-package text-base" aria-hidden="true" />
          <span>View All Orders</span>
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {OVERVIEW_STATS.map((stat) => (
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
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/')({
  component: DashboardOverviewPage,
})
