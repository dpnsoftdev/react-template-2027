import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRoles } from '@/features/auth'

function BuyerLayout() {
  return <Outlet />
}

export const Route = createFileRoute('/_authenticated/buyer')({
  beforeLoad: requireRoles(['Buyer', 'SystemAdmin']),
  component: BuyerLayout,
})
