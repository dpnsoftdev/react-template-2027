import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getDefaultRouteByRole } from "@/features/auth";

function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <Outlet />
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_public")({
  beforeLoad: ({ context }) => {
    if (context.auth.isAuthenticated && context.auth.user) {
      throw redirect({
        to: getDefaultRouteByRole(context.auth.user.role),
      });
    }
  },
  component: PublicLayout,
});
