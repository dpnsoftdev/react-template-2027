import { useTable } from '@tanstack/react-table'
import {
  orderColumns,
  orderTableFeatures,
} from '@/features/orders/components/columns'
import type {
  Order,
  OrderFilters,
  OrderStatus,
} from '@/features/orders/schemas/orderSchemas'
import { cn } from '@/utils/cn'

export interface OrderTableProps {
  data: Order[]
  total: number
  filters: OrderFilters
  onFiltersChange: (next: Partial<OrderFilters>) => void
}

const STATUS_OPTIONS: Array<{ value: OrderStatus | 'all'; label: string }> = [
  { value: 'all', label: 'All Statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_transit', label: 'In Transit' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
]

export function OrderTable({
  data,
  total,
  filters,
  onFiltersChange,
}: OrderTableProps) {
  const table = useTable({
    features: orderTableFeatures,
    columns: orderColumns,
    data,
  })

  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize))
  const rows = table.getRowModel().rows

  return (
    <div className="card-panel p-0 overflow-hidden">
      <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-60 max-w-sm">
          <span
            className="i-lucide-search text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.search ?? ''}
            onChange={(event) =>
              onFiltersChange({
                search: event.target.value || undefined,
                page: 1,
              })
            }
            placeholder="Search tracking #, customer, destination..."
            className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_OPTIONS.map((option) => {
            const isActive =
              option.value === 'all'
                ? !filters.status
                : filters.status === option.value
            return (
              <button
                key={option.value}
                type="button"
                onClick={() =>
                  onFiltersChange({
                    status: option.value === 'all' ? undefined : option.value,
                    page: 1,
                  })
                }
                className={cn(
                  'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900',
                )}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500"
              >
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 whitespace-nowrap">
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={orderColumns.length}
                  className="px-4 py-12 text-center text-slate-500"
                >
                  No orders matched your current filters.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-slate-50"
                >
                  {row.getAllCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3.5 whitespace-nowrap">
                      <table.FlexRender cell={cell} />
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
        <span>
          Showing <strong className="text-slate-900">{rows.length}</strong> of{' '}
          <strong className="text-slate-900">{total}</strong> orders
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={filters.page <= 1}
            onClick={() => onFiltersChange({ page: Math.max(1, filters.page - 1) })}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Previous
          </button>
          <span className="tabular-nums">
            Page {filters.page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={filters.page >= totalPages}
            onClick={() =>
              onFiltersChange({ page: Math.min(totalPages, filters.page + 1) })
            }
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
