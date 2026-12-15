import { Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { getDefaultRouteByRole } from "@/features/auth/utils/authUtils";

export function ForbiddenView() {
  const user = useAuthStore((state) => state.user);
  const fallbackRoute = user ? getDefaultRouteByRole(user.role) : "/login";

  return (
    <div className="mx-auto max-w-lg py-12">
      <div className="rounded-xl border border-border bg-card p-8 text-center text-card-foreground shadow-sm">
        <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-destructive-subtle text-destructive-subtle-foreground">
          <ShieldAlert className="size-7" aria-hidden="true" />
        </div>

        <Badge variant="destructive" size="sm">
          Error 403
        </Badge>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
          Access Denied
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your current role{" "}
          {user ? (
            <strong className="font-semibold text-foreground">
              ({user.role})
            </strong>
          ) : null}{" "}
          does not have permission to view this page.
        </p>

        <div className="mt-6 flex justify-center">
          <Button render={<Link to={fallbackRoute} />} nativeButton={false}>
            <ArrowLeft aria-hidden="true" />
            <span>Return to Dashboard</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
