import { createColumnHelper, tableFeatures } from "@tanstack/react-table";
import {
  Clock,
  PackageCheck,
  Truck,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import type {
  Order,
  OrderStatus,
} from "@/features/orders/schemas/orderSchemas";

export const orderTableFeatures = tableFeatures({});

const columnHelper = createColumnHelper<typeof orderTableFeatures, Order>();

const STATUS_META: Record<
  OrderStatus,
  { label: string; variant: BadgeVariant; Icon: LucideIcon }
> = {
  pending: {
    label: "Pending",
    variant: "warning",
    Icon: Clock,
  },
  in_transit: {
    label: "In Transit",
    variant: "info",
    Icon: Truck,
  },
  delivered: {
    label: "Delivered",
    variant: "success",
    Icon: PackageCheck,
  },
  cancelled: {
    label: "Cancelled",
    variant: "destructive",
    Icon: XCircle,
  },
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const orderColumns = columnHelper.columns([
  columnHelper.accessor("trackingNumber", {
    header: "Tracking #",
    cell: (info) => (
      <span className="font-mono text-xs font-semibold text-foreground">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("customerName", {
    header: "Customer",
    cell: (info) => (
      <span className="font-medium text-foreground">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("destination", {
    header: "Destination",
  }),
  columnHelper.accessor("carrier", {
    header: "Carrier",
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const { Icon, label, variant } = STATUS_META[info.getValue()];
      return (
        <Badge variant={variant}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </Badge>
      );
    },
  }),
  columnHelper.accessor("totalAmount", {
    header: "Amount",
    cell: (info) => (
      <span className="font-medium tabular-nums text-foreground">
        {currencyFormatter.format(info.getValue())}
      </span>
    ),
  }),
  columnHelper.accessor("estimatedDelivery", {
    header: "Est. Delivery",
    cell: (info) => (
      <span className="tabular-nums text-muted-foreground">
        {info.getValue()}
      </span>
    ),
  }),
]);
