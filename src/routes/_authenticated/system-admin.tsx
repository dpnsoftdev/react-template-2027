import { createFileRoute, Outlet } from "@tanstack/react-router";

import { requireRoles } from "@/features/auth";

function SystemAdminLayout() {
  return <Outlet />;
}

export const Route = createFileRoute("/_authenticated/system-admin")({
  beforeLoad: requireRoles(["SystemAdmin"]),
  component: SystemAdminLayout,
});
