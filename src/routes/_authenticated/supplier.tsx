import { createFileRoute, Outlet } from '@tanstack/react-router'
import { requireRoles } from '@/features/auth'

function SupplierLayout() {
  return <Outlet />
}

export const Route = createFileRoute('/_authenticated/supplier')({
  beforeLoad: requireRoles(['Supplier', 'SystemAdmin']),
  component: SupplierLayout,
})
