import {
  Building2,
  ClipboardCheck,
  FileSpreadsheet,
  LayoutDashboard,
  MapPin,
  ShoppingBag,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { WorkspaceRole } from "@/features/auth";

export type NavRoutePath =
  | "/system-admin/supplier-management"
  | "/system-admin/internal-user"
  | "/buyer/overview"
  | "/buyer/orders"
  | "/buyer/tracking"
  | "/buyer/templates/standard"
  | "/buyer/templates/custom"
  | "/buyer/suppliers"
  | "/supplier/overview"
  | "/supplier/fulfillment"
  | "/supplier/shipments";

export interface NavChildItem {
  label: string;
  to: NavRoutePath;
}

export interface NavItem {
  label: string;
  icon: LucideIcon;
  to?: NavRoutePath;
  children?: NavChildItem[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS_BY_ROLE: Record<WorkspaceRole, NavGroup[]> = {
  SystemAdmin: [
    {
      label: "System Administration",
      items: [
        {
          label: "Supplier Management",
          to: "/system-admin/supplier-management",
          icon: Building2,
        },
        {
          label: "Internal User Management",
          to: "/system-admin/internal-user",
          icon: Users,
        },
      ],
    },
  ],
  Buyer: [
    {
      label: "Buyer Portal",
      items: [
        {
          label: "Buyer Overview",
          to: "/buyer/overview",
          icon: LayoutDashboard,
        },
        {
          label: "My Orders",
          to: "/buyer/orders",
          icon: ShoppingBag,
        },
        {
          label: "Shipment Tracking",
          to: "/buyer/tracking",
          icon: MapPin,
        },
      ],
    },
    {
      label: "Management",
      items: [
        {
          label: "Tracking Templates",
          icon: FileSpreadsheet,
          children: [
            {
              label: "Standard Templates",
              to: "/buyer/templates/standard",
            },
            {
              label: "Custom Templates",
              to: "/buyer/templates/custom",
            },
          ],
        },
        {
          label: "Suppliers",
          to: "/buyer/suppliers",
          icon: Building2,
        },
      ],
    },
  ],
  Supplier: [
    {
      label: "Supplier Portal",
      items: [
        {
          label: "Supplier Overview",
          to: "/supplier/overview",
          icon: LayoutDashboard,
        },
        {
          label: "Order Fulfillment",
          to: "/supplier/fulfillment",
          icon: ClipboardCheck,
        },
        {
          label: "Dispatch & Shipments",
          to: "/supplier/shipments",
          icon: Truck,
        },
      ],
    },
  ],
};
