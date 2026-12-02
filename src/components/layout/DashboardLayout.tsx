import { Link, Outlet } from '@tanstack/react-router'

export function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans">
      <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col">
        <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-200">
          <span className="i-lucide-truck text-xl text-blue-600" aria-hidden="true" />
          <span className="font-semibold text-base tracking-tight text-slate-900">
            OrderTrack
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1" aria-label="Main navigation">
          <Link
            to="/"
            activeOptions={{ exact: true }}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            activeProps={{
              className:
                'bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700',
            }}
          >
            <span className="i-lucide-layout-dashboard text-base" aria-hidden="true" />
            <span>Overview</span>
          </Link>

          <Link
            to="/orders"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            activeProps={{
              className:
                'bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700',
            }}
          >
            <span className="i-lucide-package text-base" aria-hidden="true" />
            <span>Orders</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-200 text-xs text-slate-500">
          Order Tracking Dashboard
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-8 bg-white border-b border-slate-200 flex items-center justify-between">
          <h1 className="text-sm font-medium text-slate-600">
            Logistics &amp; Shipment Operations
          </h1>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="i-lucide-bell text-lg text-slate-400" aria-hidden="true" />
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
              OP
            </span>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
