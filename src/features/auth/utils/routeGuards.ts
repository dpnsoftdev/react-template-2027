import { redirect } from '@tanstack/react-router'
import type { Role, User } from '@/features/auth/schemas/authSchemas'

export interface RouterAuthContext {
  user: User | null
  isAuthenticated: boolean
  hasRole: (allowedRoles: readonly Role[]) => boolean
}

export function requireRoles(allowedRoles: readonly Role[]) {
  return ({
    context,
    location,
  }: {
    context: { auth: RouterAuthContext }
    location: { href: string }
  }) => {
    if (!context.auth.isAuthenticated || !context.auth.user) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      })
    }

    if (!context.auth.hasRole(allowedRoles)) {
      throw redirect({
        to: '/403',
      })
    }
  }
}
