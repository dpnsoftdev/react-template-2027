import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import appLogoLight from "@/assets/app_logo_light.svg";
import { cn } from "@/utils/cn";

export type AuthTab = "login" | "register";

export interface AuthSplitLayoutProps {
  activeTab: AuthTab;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  bottomSection?: ReactNode;
}

export function AuthSplitLayout({
  activeTab,
  title,
  subtitle,
  children,
  footer,
  bottomSection,
}: AuthSplitLayoutProps) {
  return (
    <div
      data-slot="auth-split-layout"
      className="flex min-h-screen w-full flex-col bg-background font-sans text-foreground lg:grid lg:grid-cols-2"
    >
      {/* Left Brand Panel */}
      <aside
        data-slot="auth-brand-panel"
        className="flex shrink-0 items-center justify-center bg-primary px-6 py-8 sm:py-10 lg:sticky lg:top-0 lg:h-screen lg:p-12"
      >
        <img
          src={appLogoLight}
          alt="Brand logo"
          className="aspect-square w-20 max-w-[174px] select-none sm:w-24 md:w-28 lg:w-[clamp(120px,14vw,174px)]"
        />
      </aside>

      {/* Right Form Panel */}
      <main
        data-slot="auth-content-panel"
        className="flex flex-1 flex-col items-center justify-center bg-background px-4 py-8 sm:px-8 sm:py-10 lg:min-h-screen lg:px-10"
      >
        <div className="w-full max-w-[486px] min-w-0">
          {/* Segmented Mode Switcher */}
          <nav
            aria-label="Authentication mode"
            data-slot="auth-mode-tabs"
            className="grid grid-cols-2 divide-x divide-border overflow-hidden rounded-lg border border-border bg-background shadow-2xs"
          >
            <Link
              to="/login"
              aria-current={activeTab === "login" ? "page" : undefined}
              className={cn(
                "flex h-10 items-center justify-center px-3 text-center text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-4",
                activeTab === "login"
                  ? "bg-primary-subtle/70 font-semibold text-primary-subtle-foreground"
                  : "bg-background font-medium text-foreground hover:bg-muted",
              )}
            >
              Internal login
            </Link>
            <Link
              to="/register"
              aria-current={activeTab === "register" ? "page" : undefined}
              className={cn(
                "flex h-10 items-center justify-center px-3 text-center text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-4",
                activeTab === "register"
                  ? "bg-primary-subtle/70 font-semibold text-primary-subtle-foreground"
                  : "bg-background font-medium text-foreground hover:bg-muted",
              )}
            >
              Request access
            </Link>
          </nav>

          {/* Main Auth Card */}
          <section
            data-slot="auth-card"
            className="mt-4 rounded-xl border border-border bg-card px-5 py-6 text-card-foreground shadow-lg sm:px-8 sm:py-7"
          >
            <header className="mb-6 text-center">
              <h1 className="text-lg font-bold tracking-tight text-foreground">
                {title}
              </h1>
              <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
            </header>

            {children}
          </section>

          {footer ? (
            <div
              data-slot="auth-footer"
              className="mt-5 text-center text-xs text-muted-foreground"
            >
              {footer}
            </div>
          ) : null}

          {bottomSection ? (
            <div data-slot="auth-bottom-section" className="mt-6">
              {bottomSection}
            </div>
          ) : null}
        </div>
      </main>
    </div>
  );
}
