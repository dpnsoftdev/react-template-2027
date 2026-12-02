import { useEffect, type ChangeEvent } from 'react'
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useRouter,
} from '@tanstack/react-router'
import { NAV_ITEMS_BY_ROLE } from '@/config/navigation'
import {
  useAuthStore,
  WorkspaceRoleSchema,
  type WorkspaceRole,
} from '@/features/auth'
import { cn } from '@/utils/cn'

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return 'U'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function DashboardLayout() {
  const user = useAuthStore((state) => state.user)
  const activeWorkspace = useAuthStore((state) => state.activeWorkspace)
  const switchWorkspace = useAuthStore((state) => state.switchWorkspace)
  const logout = useAuthStore((state) => state.logout)
  const navigate = useNavigate()
  const router = useRouter()
  const location = useLocation()

  const isSystemAdmin = user?.role === 'SystemAdmin'
  const currentWorkspace: WorkspaceRole = isSystemAdmin
    ? activeWorkspace
    : user?.role === 'Supplier'
      ? 'Supplier'
      : 'Buyer'

  useEffect(() => {
    if (!isSystemAdmin) {
      return
    }
    if (
      location.pathname.startsWith('/supplier') &&
      activeWorkspace !== 'Supplier'
    ) {
      switchWorkspace('Supplier')
    } else if (
      location.pathname.startsWith('/buyer') &&
      activeWorkspace !== 'Buyer'
    ) {
      switchWorkspace('Buyer')
    }
  }, [activeWorkspace, isSystemAdmin, location.pathname, switchWorkspace])

  const navItems = NAV_ITEMS_BY_ROLE[currentWorkspace]

  const handleWorkspaceChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const parsed = WorkspaceRoleSchema.safeParse(event.target.value)
    if (!parsed.success) {
      return
    }

    const nextWorkspace = parsed.data
    switchWorkspace(nextWorkspace)
    router.update({
      context: {
        ...router.options.context,
        auth: useAuthStore.getState(),
      },
    })
    void navigate({
      to: nextWorkspace === 'Buyer' ? '/buyer/overview' : '/supplier/overview',
    })
  }

  const handleLogout = () => {
    logout()
    router.update({
      context: {
        ...router.options.context,
        auth: useAuthStore.getState(),
      },
    })
    void navigate({
      to: '/login',
      replace: true,
    })
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans">
      <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col">
        <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-200">
          <span className="i-lucide-truck text-xl text-blue-600" aria-hidden="true" />
          <span className="font-semibold text-base tracking-tight text-slate-900">
            OrderTrack
          </span>
        </div>

        <div className="px-4 pt-4 pb-2">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            {currentWorkspace} Portal
          </p>
        </div>

        <nav className="flex-1 px-4 pb-4 space-y-1" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              activeProps={{
                className:
                  'bg-blue-50 text-blue-700 hover:bg-blue-50 hover:text-blue-700',
              }}
            >
              <span className={cn(item.icon, 'text-base')} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-1">
          <p className="text-xs font-medium text-slate-700 truncate">
            {user?.name ?? 'Guest'}
          </p>
          <p className="text-xs text-slate-500">
            Role: <span className="font-medium text-slate-700">{user?.role}</span>
          </p>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-8 bg-white border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-sm font-medium text-slate-600 truncate">
              Logistics &amp; Shipment Operations
            </h1>
            <span className="hidden sm:inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {currentWorkspace} UI
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {isSystemAdmin ? (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="workspace-switcher"
                  className="text-xs font-medium text-slate-500 hidden md:inline"
                >
                  Workspace:
                </label>
                <div className="relative">
                  <select
                    id="workspace-switcher"
                    aria-label="Switch workspace UI"
                    value={currentWorkspace}
                    onChange={handleWorkspaceChange}
                    className="appearance-none rounded-lg border border-slate-300 bg-white pl-3 pr-8 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
                  >
                    <option value="Buyer">Buyer UI</option>
                    <option value="Supplier">Supplier UI</option>
                  </select>
                  <span
                    className="i-lucide-chevron-down text-xs text-slate-500 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ) : null}

            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
                {getUserInitials(user?.name ?? 'User')}
              </span>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-semibold text-slate-900">
                  {user?.name}
                </p>
                <p className="text-[11px] text-slate-500">{user?.role}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-1 cursor-pointer"
            >
              <span className="i-lucide-log-out text-sm" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
