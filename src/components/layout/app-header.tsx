import { Fragment, type ComponentProps, type ReactNode } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { LogOut } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/utils/cn";

type AppHeaderRoute = LinkProps["to"] | (string & {});

interface AppHeaderBadge {
  label: string;
  to?: AppHeaderRoute;
  showDot?: boolean;
}

interface AppHeaderBreadcrumbItem {
  label: string;
  to?: AppHeaderRoute;
}

interface AppHeaderWorkspaceOption {
  label: string;
  value: string;
}

interface AppHeaderUser {
  name: string;
  role?: string;
  avatarUrl?: string;
  initials?: string;
}

type AppHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  badge?: AppHeaderBadge;
  breadcrumbs?: ReadonlyArray<AppHeaderBreadcrumbItem>;
  workspace?: string;
  workspaceOptions?: ReadonlyArray<AppHeaderWorkspaceOption>;
  showWorkspaceSwitcher?: boolean;
  onWorkspaceChange?: (value: string | null) => void;
  user?: AppHeaderUser;
  onLogout?: () => void;
  actions?: ReactNode;
};

function AppHeader({
  badge,
  breadcrumbs = [],
  workspace,
  workspaceOptions = [],
  showWorkspaceSwitcher = false,
  onWorkspaceChange,
  user,
  onLogout,
  actions,
  className,
  ...props
}: AppHeaderProps) {
  const hasWorkspaceSwitcher =
    showWorkspaceSwitcher && workspaceOptions.length > 0 && Boolean(workspace);
  const hasLeftRightDivider =
    (hasWorkspaceSwitcher || Boolean(actions)) &&
    (Boolean(user) || Boolean(onLogout));

  return (
    <header
      data-slot="app-header"
      className={cn(
        "flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-4 sm:px-8",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <SidebarTrigger className="shrink-0 md:hidden" />

        {(badge || breadcrumbs.length > 0) && (
          <Breadcrumb className="min-w-0 flex-1">
            <BreadcrumbList className="flex-nowrap items-center gap-2 overflow-hidden">
              {badge && (
                <>
                  <BreadcrumbItem className="shrink-0">
                    <Badge
                      dot={badge.showDot ?? true}
                      size="lg"
                      variant="success"
                      render={
                        badge.to ? (
                          <Link to={badge.to as LinkProps["to"]} />
                        ) : undefined
                      }
                      className="rounded-md border-transparent bg-utility-green-border px-2.5 text-primary-subtle-foreground hover:bg-utility-green-border/85 dark:bg-utility-green-border dark:text-utility-green-foreground dark:hover:bg-utility-green-border/80 [&_[data-slot=badge-dot]]:size-2.5"
                    >
                      {badge.label}
                    </Badge>
                  </BreadcrumbItem>

                  {breadcrumbs.length > 0 && (
                    <BreadcrumbSeparator className="shrink-0 text-muted-foreground/70" />
                  )}
                </>
              )}

              {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;
                const key = `${item.label}-${index}`;

                return (
                  <Fragment key={key}>
                    <BreadcrumbItem
                      className={cn(
                        isLast ? "min-w-0" : "hidden shrink-0 sm:inline-flex",
                      )}
                    >
                      {isLast ? (
                        <BreadcrumbPage className="block truncate font-semibold text-primary">
                          {item.label}
                        </BreadcrumbPage>
                      ) : item.to ? (
                        <BreadcrumbLink
                          render={<Link to={item.to as LinkProps["to"]} />}
                          className="truncate text-muted-foreground hover:text-foreground"
                        >
                          {item.label}
                        </BreadcrumbLink>
                      ) : (
                        <span className="truncate text-muted-foreground">
                          {item.label}
                        </span>
                      )}
                    </BreadcrumbItem>

                    {!isLast && (
                      <BreadcrumbSeparator className="hidden shrink-0 text-muted-foreground/70 sm:inline-flex" />
                    )}
                  </Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        {actions}

        {hasWorkspaceSwitcher && (
          <div className="flex items-center gap-2">
            <Label
              htmlFor="workspace-switcher"
              className="hidden text-xs text-muted-foreground md:inline"
            >
              Workspace:
            </Label>
            <Select
              value={workspace}
              items={workspaceOptions}
              onValueChange={onWorkspaceChange}
            >
              <SelectTrigger
                id="workspace-switcher"
                aria-label="Switch workspace UI"
                size="sm"
                className="w-36 font-medium"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                {workspaceOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {hasLeftRightDivider && (
          <Separator orientation="vertical" className="h-6" />
        )}

        {onLogout && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="hover:border-utility-red-border hover:bg-destructive-subtle hover:text-destructive-subtle-foreground"
          >
            <LogOut aria-hidden="true" />
            <span>Logout</span>
          </Button>
        )}
      </div>
    </header>
  );
}

export {
  AppHeader,
  type AppHeaderBadge,
  type AppHeaderBreadcrumbItem,
  type AppHeaderProps,
  type AppHeaderRoute,
  type AppHeaderUser,
  type AppHeaderWorkspaceOption,
};
