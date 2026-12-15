import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  orderQueries,
  orderSearchSchema,
  OrderTable,
  type OrderFilters,
} from "@/features/orders";

function BuyerOrdersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(orderQueries.list(search));

  const handleFiltersChange = (next: Partial<OrderFilters>) => {
    void navigate({
      search: (prev) => ({
        ...prev,
        ...next,
      }),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="info">
          <ShoppingBag aria-hidden="true" />
          Buyer Workspace
        </Badge>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          My Orders
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Filter, search, and monitor your purchase orders across carriers in
          real time.
        </p>
      </div>

      <OrderTable
        data={data.items}
        total={data.total}
        filters={search}
        onFiltersChange={handleFiltersChange}
      />
    </div>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/orders")({
  validateSearch: orderSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context: { queryClient }, deps }) =>
    queryClient.ensureQueryData(orderQueries.list(deps)),
  component: BuyerOrdersPage,
});
