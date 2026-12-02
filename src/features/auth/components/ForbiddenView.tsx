import { Link } from '@tanstack/react-router'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import { getDefaultRouteByRole } from '@/features/auth/utils/authUtils'

export function ForbiddenView() {
  const user = useAuthStore((state) => state.user)
  const fallbackRoute = user ? getDefaultRouteByRole(user.role) : '/login'

  return (
    <div className="mx-auto max-w-lg py-12">
      <div className="card-panel p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          <span className="i-lucide-shield-alert text-2xl" aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-rose-600">
          Error 403
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Access Denied
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Your current role{' '}
          {user ? (
            <strong className="font-semibold text-slate-900">({user.role})</strong>
          ) : null}{' '}
          does not have permission to view this page.
        </p>

        <div className="mt-6 flex justify-center">
          <Link to={fallbackRoute} className="btn-primary">
            <span className="i-lucide-arrow-left text-base" aria-hidden="true" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
