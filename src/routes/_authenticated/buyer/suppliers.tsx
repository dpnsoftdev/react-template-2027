import { createFileRoute } from "@tanstack/react-router";

function BuyerSuppliersPage() {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-foreground">
      Suppliers
    </h2>
  );
}

export const Route = createFileRoute("/_authenticated/buyer/suppliers")({
  component: BuyerSuppliersPage,
});
