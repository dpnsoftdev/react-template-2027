import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getDefaultRouteByRole } from "@/features/auth";

function PublicLayout() {
  return <Outlet />;
}

export const Route = createFileRoute("/_public")({
  beforeLoad: ({ context, location }) => {
    if (
      location.pathname !== "/ui-guide" &&
      context.auth.isAuthenticated &&
      context.auth.user
    ) {
      throw redirect({
        to: getDefaultRouteByRole(context.auth.user.role),
      });
    }
  },
  component: PublicLayout,
});
