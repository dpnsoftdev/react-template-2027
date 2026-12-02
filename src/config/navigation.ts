import type { WorkspaceRole } from '@/features/auth'

export type NavRoutePath =
  | '/buyer/overview'
  | '/buyer/orders'
  | '/buyer/tracking'
  | '/supplier/overview'
  | '/supplier/fulfillment'
  | '/supplier/shipments'

export interface NavItem {
  label: string
  to: NavRoutePath
  icon: string
}

export const NAV_ITEMS_BY_ROLE: Record<WorkspaceRole, NavItem[]> = {
  Buyer: [
    {
      label: 'Buyer Overview',
      to: '/buyer/overview',
      icon: 'i-lucide-layout-dashboard',
    },
    {
      label: 'My Orders',
      to: '/buyer/orders',
      icon: 'i-lucide-shopping-bag',
    },
    {
      label: 'Shipment Tracking',
      to: '/buyer/tracking',
      icon: 'i-lucide-map-pin',
    },
  ],
  Supplier: [
    {
      label: 'Supplier Overview',
      to: '/supplier/overview',
      icon: 'i-lucide-layout-dashboard',
    },
    {
      label: 'Order Fulfillment',
      to: '/supplier/fulfillment',
      icon: 'i-lucide-clipboard-check',
    },
    {
      label: 'Dispatch & Shipments',
      to: '/supplier/shipments',
      icon: 'i-lucide-truck',
    },
  ],
}
