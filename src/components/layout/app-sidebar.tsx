import { useState } from "react";
import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";
import {
  Activity,
  BarChart2,
  ChevronRight,
  ChevronsUpDown,
  CircleHelp,
  House,
  MapPin,
  PanelLeftClose,
  Settings,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import appLogoDark from "@/assets/app_logo_dark.svg";
import appLogoLight from "@/assets/app_logo_light.svg";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarLabel,
} from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  type SidebarProps,
  type SidebarSurface,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/utils/cn";

type NavRoute = LinkProps["to"] | (string & {});

interface NavChildItem {
  label: string;
  to: NavRoute;
}

interface NavItem {
  label: string;
  icon: LucideIcon;
  to?: NavRoute;
  badge?: string | number;
  children?: NavChildItem[];
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

interface AppSidebarUser {
  name: string;
  email: string;
  avatarUrl?: string;
  initials?: string;
}

type AppSidebarProps = Omit<SidebarProps, "children"> & {
  title?: string;
  description?: string;
  surface?: SidebarSurface;
  navGroups?: NavGroup[];
  footerItems?: NavItem[];
  user?: AppSidebarUser;
  onUserClick?: () => void;
};

const DEFAULT_NAV_GROUPS: NavGroup[] = [
  {
    label: "Operations",
    items: [
      {
        label: "Dashboard",
        icon: House,
        to: "/dashboard",
      },
      {
        label: "Work orders",
        icon: Wrench,
        badge: 12,
        children: [
          { label: "Open", to: "/work-orders/open" },
          { label: "Scheduled", to: "/work-orders/scheduled" },
          { label: "Completed", to: "/work-orders/completed" },
        ],
      },
      {
        label: "Assets",
        icon: Zap,
        children: [
          { label: "Turbines", to: "/assets/turbines" },
          { label: "Substations", to: "/assets/substations" },
        ],
      },
      {
        label: "Sites",
        icon: MapPin,
        children: [
          { label: "Active sites", to: "/sites/active" },
          { label: "Regions", to: "/sites/regions" },
        ],
      },
    ],
  },
  {
    label: "Insights",
    items: [
      {
        label: "Reports",
        icon: BarChart2,
        to: "/reports",
      },
      {
        label: "Activity",
        icon: Activity,
        to: "/activity",
      },
      {
        label: "Crews",
        icon: Users,
        to: "/crews",
      },
    ],
  },
];

const DEFAULT_FOOTER_ITEMS: NavItem[] = [
  {
    label: "Help & support",
    icon: CircleHelp,
    to: "/help",
  },
  {
    label: "Settings",
    icon: Settings,
    to: "/settings",
  },
];

const DEFAULT_USER: AppSidebarUser = {
  name: "Olivia Rhye",
  email: "olivia@gevernova.com",
};

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "U";
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isPathActive(pathname: string, to?: string): boolean {
  if (!to) {
    return false;
  }
  if (to === "/") {
    return pathname === "/";
  }
  return pathname === to || pathname.startsWith(`${to}/`);
}

function AppSidebarLogo({ surface }: { surface: SidebarSurface }) {
  if (surface === "primary") {
    return (
      <img
        src={appLogoLight}
        alt=""
        aria-hidden="true"
        className="size-8 shrink-0 select-none"
      />
    );
  }

  return (
    <>
      <img
        src={appLogoDark}
        alt=""
        aria-hidden="true"
        className="size-8 shrink-0 select-none dark:hidden"
      />
      <img
        src={appLogoLight}
        alt=""
        aria-hidden="true"
        className="hidden size-8 shrink-0 select-none dark:block"
      />
    </>
  );
}

function NavCollapsibleItem({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const { state, isMobile, setOpen } = useSidebar();
  const children = item.children ?? [];
  const hasActiveChild = children.some((child) =>
    isPathActive(pathname, child.to),
  );
  const isParentActive = isPathActive(pathname, item.to) || hasActiveChild;

  const [isOpen, setIsOpen] = useState(hasActiveChild);
  const [prevHasActiveChild, setPrevHasActiveChild] = useState(hasActiveChild);

  if (hasActiveChild !== prevHasActiveChild) {
    setPrevHasActiveChild(hasActiveChild);
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }

  const Icon = item.icon;

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (state === "collapsed" && !isMobile) {
          setOpen(true);
          setIsOpen(true);
          return;
        }
        setIsOpen(nextOpen);
      }}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger
          render={
            <SidebarMenuButton isActive={isParentActive} tooltip={item.label} />
          }
        >
          <Icon aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate">{item.label}</span>
          {item.badge !== undefined && (
            <SidebarMenuBadge className="static">{item.badge}</SidebarMenuBadge>
          )}
          <ChevronRight
            aria-hidden="true"
            className="size-4 shrink-0 transition-transform duration-200 group-data-[collapsible=icon]:hidden group-data-open/collapsible:rotate-90"
          />
        </CollapsibleTrigger>

        <CollapsibleContent>
          <SidebarMenuSub>
            {children.map((child) => (
              <SidebarMenuSubItem key={child.to}>
                <SidebarMenuSubButton
                  isActive={isPathActive(pathname, child.to)}
                  render={<Link to={child.to as LinkProps["to"]} />}
                >
                  <span>{child.label}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

function NavLeafItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const Icon = item.icon;
  const active = isPathActive(pathname, item.to);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        tooltip={item.label}
        render={item.to ? <Link to={item.to as LinkProps["to"]} /> : undefined}
      >
        <Icon aria-hidden="true" />
        <span>{item.label}</span>
      </SidebarMenuButton>
      {item.badge !== undefined && (
        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  );
}

function AppSidebar({
  title = "Vernova Ops",
  description,
  surface = "default",
  collapsible = "icon",
  navGroups = DEFAULT_NAV_GROUPS,
  footerItems = DEFAULT_FOOTER_ITEMS,
  user = DEFAULT_USER,
  onUserClick,
  ...props
}: AppSidebarProps) {
  const { state, isMobile, toggleSidebar } = useSidebar();
  const pathname = useRouterState({
    select: (routerState) => routerState.location.pathname,
  });

  const isCollapsedRail = state === "collapsed" && !isMobile;
  const initials = user.initials ?? getUserInitials(user.name);

  return (
    <Sidebar collapsible={collapsible} surface={surface} {...props}>
      <SidebarHeader>
        <div
          data-slot="app-sidebar-header"
          className="flex items-center gap-2.5 px-1 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
        >
          {isCollapsedRail ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    type="button"
                    onClick={toggleSidebar}
                    aria-label="Expand sidebar"
                    className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md ring-sidebar-ring outline-hidden transition-opacity hover:opacity-85 focus-visible:ring-2"
                  />
                }
              >
                <AppSidebarLogo surface={surface} />
              </TooltipTrigger>
              <TooltipContent side="right" align="center">
                Expand sidebar
              </TooltipContent>
            </Tooltip>
          ) : (
            <div className="inline-flex size-8 shrink-0 items-center justify-center">
              <AppSidebarLogo surface={surface} />
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
            <span
              className={cn(
                "truncate text-sm leading-tight font-semibold",
                surface === "primary"
                  ? "text-sidebar-primary-foreground"
                  : "text-foreground",
              )}
            >
              {title}
            </span>
            {description && (
              <span
                className={cn(
                  "truncate text-xs leading-tight",
                  surface === "primary"
                    ? "text-(--sidebar-primary-muted-foreground,color-mix(in_oklab,var(--sidebar-primary-foreground)_72%,transparent))"
                    : "text-muted-foreground",
                )}
              >
                {description}
              </span>
            )}
          </div>

          <SidebarTrigger
            aria-label="Collapse sidebar"
            className="ml-auto shrink-0 group-data-[collapsible=icon]:hidden"
          >
            <PanelLeftClose className="size-4" aria-hidden="true" />
            <span className="sr-only">Collapse sidebar</span>
          </SidebarTrigger>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group, index) => (
          <SidebarGroup key={group.label ?? `nav-group-${index}`}>
            {group.label && (
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) =>
                  item.children && item.children.length > 0 ? (
                    <NavCollapsibleItem
                      key={item.label}
                      item={item}
                      pathname={pathname}
                    />
                  ) : (
                    <NavLeafItem
                      key={item.label}
                      item={item}
                      pathname={pathname}
                    />
                  ),
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        {footerItems.length > 0 && (
          <SidebarMenu>
            {footerItems.map((item) => (
              <NavLeafItem key={item.label} item={item} pathname={pathname} />
            ))}
          </SidebarMenu>
        )}

        <SidebarSeparator className="mx-0" />

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={user.name}
              onClick={onUserClick}
              className="gap-2.5 group-data-[collapsible=icon]:justify-center"
            >
              <AvatarLabel
                name={user.name}
                description={user.email}
                className={cn(
                  "min-w-0 flex-1 group-data-[collapsible=icon]:flex-none group-data-[collapsible=icon]:gap-0 [&>div]:group-data-[collapsible=icon]:hidden",
                  surface === "primary" &&
                    "[&>div>span:first-child]:text-sidebar-primary-foreground [&>div>span:last-child]:text-(--sidebar-primary-muted-foreground,color-mix(in_oklab,var(--sidebar-primary-foreground)_72%,transparent))",
                )}
              >
                <Avatar
                  size="md"
                  className={cn(
                    surface === "primary" &&
                      "border-sidebar-border bg-sidebar-accent",
                  )}
                >
                  {user.avatarUrl && (
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                  )}
                  <AvatarFallback
                    className={cn(
                      surface === "primary" &&
                        "bg-sidebar-accent text-sidebar-primary-foreground",
                    )}
                  >
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </AvatarLabel>

              <ChevronsUpDown
                aria-hidden="true"
                className={cn(
                  "ml-auto size-4 shrink-0 group-data-[collapsible=icon]:hidden",
                  surface === "primary"
                    ? "text-(--sidebar-primary-muted-foreground,color-mix(in_oklab,var(--sidebar-primary-foreground)_72%,transparent))"
                    : "text-muted-foreground",
                )}
              />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

export {
  AppSidebar,
  type AppSidebarProps,
  type AppSidebarUser,
  type NavChildItem,
  type NavGroup,
  type NavItem,
  type NavRoute,
};
