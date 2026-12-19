import { useEffect, useMemo } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";

import {
  AppHeader,
  type AppHeaderBreadcrumbItem,
  type AppHeaderUser,
} from "@/components/layout/app-header";
import {
  AppSidebar,
  type AppSidebarUser,
} from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  NAV_GROUPS_BY_ROLE,
  type NavGroup,
  type NavRoutePath,
} from "@/config/navigation";
import {
  useAuthStore,
  WorkspaceRoleSchema,
  type WorkspaceRole,
} from "@/features/auth";

const WORKSPACE_OPTIONS: ReadonlyArray<{
  label: string;
  value: WorkspaceRole;
}> = [
  { label: "System Admin UI", value: "SystemAdmin" },
  { label: "Buyer UI", value: "Buyer" },
  { label: "Supplier UI", value: "Supplier" },
];

const WORKSPACE_HOME_BY_ROLE: Record<WorkspaceRole, NavRoutePath> = {
  SystemAdmin: "/system-admin/supplier-management",
  Buyer: "/buyer/overview",
  Supplier: "/supplier/overview",
};

const WORKSPACE_LABEL_BY_ROLE: Record<WorkspaceRole, string> = {
  SystemAdmin: "System Admin",
  Buyer: "Buyer",
  Supplier: "Supplier",
};

function formatSegmentLabel(segment: string): string {
  return segment
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getFirstGroupRoute(group: NavGroup): NavRoutePath | undefined {
  for (const item of group.items) {
    if (item.to) {
      return item.to;
    }
    if (item.children?.[0]?.to) {
      return item.children[0].to;
    }
  }
  return undefined;
}

function appendTrailingSegments(
  items: AppHeaderBreadcrumbItem[],
  pathname: string,
  basePath: string,
) {
  const trailingSegments = pathname
    .slice(basePath.length)
    .split("/")
    .filter(Boolean);

  trailingSegments.forEach((segment) => {
    items.push({ label: formatSegmentLabel(segment) });
  });
}

function buildHeaderBreadcrumbs(
  pathname: string,
  workspace: WorkspaceRole,
  workspaceHome: NavRoutePath,
): AppHeaderBreadcrumbItem[] {
  const groups = NAV_GROUPS_BY_ROLE[workspace];

  for (const group of groups) {
    const groupRoute = getFirstGroupRoute(group) ?? workspaceHome;

    for (const item of group.items) {
      if (item.children && item.children.length > 0) {
        const matchedChild = item.children.find(
          (child) =>
            pathname === child.to || pathname.startsWith(`${child.to}/`),
        );

        if (matchedChild) {
          const items: AppHeaderBreadcrumbItem[] = [
            { label: group.label, to: groupRoute },
            { label: item.label, to: item.to ?? item.children[0].to },
          ];

          if (pathname === matchedChild.to) {
            items.push({ label: matchedChild.label });
          } else {
            items.push({ label: matchedChild.label, to: matchedChild.to });
            appendTrailingSegments(items, pathname, matchedChild.to);
          }

          return items;
        }
      }

      if (
        item.to &&
        (pathname === item.to || pathname.startsWith(`${item.to}/`))
      ) {
        const items: AppHeaderBreadcrumbItem[] = [
          { label: group.label, to: groupRoute },
        ];

        if (pathname === item.to) {
          items.push({ label: item.label });
        } else {
          items.push({ label: item.label, to: item.to });
          appendTrailingSegments(items, pathname, item.to);
        }

        return items;
      }
    }
  }

  const fallbackItems: AppHeaderBreadcrumbItem[] = [
    { label: `${WORKSPACE_LABEL_BY_ROLE[workspace]} Portal`, to: workspaceHome },
  ];

  if (pathname === "/403") {
    fallbackItems.push({ label: "Access Denied" });
    return fallbackItems;
  }

  const workspacePrefix =
    workspace === "SystemAdmin"
      ? "/system-admin"
      : `/${workspace.toLowerCase()}`;
  const remainingPath = pathname.startsWith(workspacePrefix)
    ? pathname.slice(workspacePrefix.length)
    : pathname;

  remainingPath
    .split("/")
    .filter(Boolean)
    .forEach((segment) => {
      fallbackItems.push({ label: formatSegmentLabel(segment) });
    });

  return fallbackItems;
}

export function DashboardLayout() {
  const user = useAuthStore((state) => state.user);
  const activeWorkspace = useAuthStore((state) => state.activeWorkspace);
  const switchWorkspace = useAuthStore((state) => state.switchWorkspace);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const router = useRouter();
  const location = useLocation();

  const isSystemAdmin = user?.role === "SystemAdmin";
  const currentWorkspace: WorkspaceRole = isSystemAdmin
    ? activeWorkspace
    : user?.role === "Supplier"
      ? "Supplier"
      : "Buyer";
  const workspaceHome: NavRoutePath = WORKSPACE_HOME_BY_ROLE[currentWorkspace];

  useEffect(() => {
    if (!isSystemAdmin) {
      return;
    }
    if (
      location.pathname.startsWith("/system-admin") &&
      activeWorkspace !== "SystemAdmin"
    ) {
      switchWorkspace("SystemAdmin");
    } else if (
      location.pathname.startsWith("/supplier") &&
      activeWorkspace !== "Supplier"
    ) {
      switchWorkspace("Supplier");
    } else if (
      location.pathname.startsWith("/buyer") &&
      activeWorkspace !== "Buyer"
    ) {
      switchWorkspace("Buyer");
    }
  }, [activeWorkspace, isSystemAdmin, location.pathname, switchWorkspace]);

  const navGroups = NAV_GROUPS_BY_ROLE[currentWorkspace];

  const sidebarUser = useMemo<AppSidebarUser>(
    () => ({
      name: user?.name ?? "Guest",
      email: user?.email ?? user?.role ?? "",
    }),
    [user?.email, user?.name, user?.role],
  );

  const headerUser = useMemo<AppHeaderUser>(
    () => ({
      name: user?.name ?? "User",
      role: user?.role,
    }),
    [user?.name, user?.role],
  );

  const headerBreadcrumbs = useMemo<AppHeaderBreadcrumbItem[]>(
    () =>
      buildHeaderBreadcrumbs(
        location.pathname,
        currentWorkspace,
        workspaceHome,
      ),
    [currentWorkspace, location.pathname, workspaceHome],
  );

  const handleWorkspaceChange = (value: string | null) => {
    const parsed = WorkspaceRoleSchema.safeParse(value);
    if (!parsed.success) {
      return;
    }

    const nextWorkspace = parsed.data;
    switchWorkspace(nextWorkspace);
    router.update({
      context: {
        ...router.options.context,
        auth: useAuthStore.getState(),
      },
    });
    void navigate({
      to: WORKSPACE_HOME_BY_ROLE[nextWorkspace],
    });
  };

  const handleLogout = () => {
    logout();
    router.update({
      context: {
        ...router.options.context,
        auth: useAuthStore.getState(),
      },
    });
    void navigate({
      to: "/login",
      replace: true,
    });
  };

  return (
    <SidebarProvider className="bg-muted font-sans text-foreground">
      <AppSidebar
        title="Application"
        description={`${WORKSPACE_LABEL_BY_ROLE[currentWorkspace]} Portal`}
        navGroups={navGroups}
        user={sidebarUser}
      />

      <SidebarInset className="min-w-0 bg-muted">
        <AppHeader
          badge={{ label: "Application", to: workspaceHome }}
          breadcrumbs={headerBreadcrumbs}
          workspace={currentWorkspace}
          workspaceOptions={WORKSPACE_OPTIONS}
          showWorkspaceSwitcher={isSystemAdmin}
          onWorkspaceChange={handleWorkspaceChange}
          user={headerUser}
          onLogout={handleLogout}
        />

        <div className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
