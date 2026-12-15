import {
  createFileRoute,
  Outlet,
  redirect,
  useRouterState,
} from "@tanstack/react-router";
import { getDefaultRouteByRole } from "@/features/auth";

function PublicLayout() {
  const isUIGuide = useRouterState({
    select: (state) => state.location.pathname === "/ui-guide",
  });

  if (isUIGuide) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-muted text-foreground font-sans flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <Outlet />
      </div>
    </div>
  );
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
