import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import {
  orderQueries,
  orderSearchSchema,
  OrderTable,
  type OrderFilters,
} from '@/features/orders'

function BuyerOrdersPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const { data } = useSuspenseQuery(orderQueries.list(search))

  const handleFiltersChange = (next: Partial<OrderFilters>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...next,
      }),
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
          <span className="i-lucide-shopping-bag text-xs" aria-hidden="true" />
          Buyer Workspace
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          My Orders
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Filter, search, and monitor your purchase orders across carriers in real time.
        </p>
      </div>

      <OrderTable
        data={data.items}
        total={data.total}
        filters={search}
        onFiltersChange={handleFiltersChange}
      />
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/buyer/orders')({
  validateSearch: orderSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(orderQueries.list(deps)),
  component: BuyerOrdersPage,
})
