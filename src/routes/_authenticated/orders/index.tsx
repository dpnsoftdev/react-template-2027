import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import {
  orderQueries,
  orderSearchSchema,
  OrderTable,
  type OrderFilters,
} from '@/features/orders'

function OrdersPage() {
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
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Orders
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Filter, search, and track shipments across carriers in real time.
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

export const Route = createFileRoute('/_authenticated/orders/')({
  validateSearch: orderSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(orderQueries.list(deps)),
  component: OrdersPage,
})
