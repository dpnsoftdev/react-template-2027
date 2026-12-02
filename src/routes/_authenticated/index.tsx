import { createFileRoute, redirect } from '@tanstack/react-router'
import { getDefaultRouteByRole } from '@/features/auth'

export const Route = createFileRoute('/_authenticated/')({
  beforeLoad: ({ context }) => {
    if (!context.auth.user) {
      throw redirect({
        to: '/login',
      })
    }

    throw redirect({
      to: getDefaultRouteByRole(context.auth.user.role),
    })
  },
})
