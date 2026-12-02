import { createColumnHelper, tableFeatures } from '@tanstack/react-table'
import { Badge, type BadgeVariant } from '@/components/ui/Badge'
import type { Order, OrderStatus } from '@/features/orders/schemas/orderSchemas'

export const orderTableFeatures = tableFeatures({})

const columnHelper = createColumnHelper<typeof orderTableFeatures, Order>()

const STATUS_META: Record<OrderStatus, { label: string; variant: BadgeVariant; icon: string }> = {
  pending: {
    label: 'Pending',
    variant: 'pending',
    icon: 'i-lucide-clock',
  },
  in_transit: {
    label: 'In Transit',
    variant: 'in-transit',
    icon: 'i-lucide-truck',
  },
  delivered: {
    label: 'Delivered',
    variant: 'delivered',
    icon: 'i-lucide-package-check',
  },
  cancelled: {
    label: 'Cancelled',
    variant: 'cancelled',
    icon: 'i-lucide-x-circle',
  },
}

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export const orderColumns = columnHelper.columns([
  columnHelper.accessor('trackingNumber', {
    header: 'Tracking #',
    cell: (info) => (
      <span className="font-mono text-xs font-semibold text-slate-900">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor('customerName', {
    header: 'Customer',
    cell: (info) => (
      <span className="font-medium text-slate-800">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor('destination', {
    header: 'Destination',
  }),
  columnHelper.accessor('carrier', {
    header: 'Carrier',
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => {
      const meta = STATUS_META[info.getValue()]
      return (
        <Badge variant={meta.variant}>
          <span className={meta.icon} aria-hidden="true" />
          <span>{meta.label}</span>
        </Badge>
      )
    },
  }),
  columnHelper.accessor('totalAmount', {
    header: 'Amount',
    cell: (info) => (
      <span className="font-medium tabular-nums text-slate-900">
        {currencyFormatter.format(info.getValue())}
      </span>
    ),
  }),
  columnHelper.accessor('estimatedDelivery', {
    header: 'Est. Delivery',
    cell: (info) => (
      <span className="tabular-nums text-slate-600">{info.getValue()}</span>
    ),
  }),
])
