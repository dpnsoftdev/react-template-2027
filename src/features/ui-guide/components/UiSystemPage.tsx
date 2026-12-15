import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Component,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";

import { DOC_GROUPS, DOC_PAGES, type DocGroup } from "../registry";

const GROUP_ICONS: Record<DocGroup, typeof BookOpen> = {
  Overview: BookOpen,
  Foundations: Palette,
  Components: Component,
};

function getInitialPageId(): string {
  if (typeof window === "undefined") return DOC_PAGES[0].id;
  const params = new URLSearchParams(window.location.search);
  const section = params.get("section");
  if (section && DOC_PAGES.some((p) => p.id === section)) {
    return section;
  }
  return DOC_PAGES[0].id;
}

function getInitialDarkMode(): boolean {
  if (typeof window === "undefined") return false;
  const saved = window.localStorage.getItem("ui-system-theme");
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return document.documentElement.classList.contains("dark");
}

export function UiSystemPage() {
  const [activePageId, setActivePageId] = useState<string>(getInitialPageId);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);
  const [activeAnchor, setActiveAnchor] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeIndex = useMemo(() => {
    const idx = DOC_PAGES.findIndex((page) => page.id === activePageId);
    return idx >= 0 ? idx : 0;
  }, [activePageId]);

  const activePage = DOC_PAGES[activeIndex];
  const prevPage = activeIndex > 0 ? DOC_PAGES[activeIndex - 1] : null;
  const nextPage =
    activeIndex < DOC_PAGES.length - 1 ? DOC_PAGES[activeIndex + 1] : null;

  const componentCount = useMemo(
    () => DOC_PAGES.filter((page) => page.group === "Components").length,
    [],
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      window.localStorage.setItem("ui-system-theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("ui-system-theme", "light");
    }
  }, [isDark]);

  // Keyboard shortcut: Cmd/Ctrl + K or "/" focuses search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === "/" && !isEditable) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Track active heading in right TOC using IntersectionObserver
  useEffect(() => {
    const tocIds = activePage.toc.map((item) => item.id);
    if (tocIds.length === 0) return;

    const elements = tocIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveAnchor(visible.target.id);
        }
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activePage]);

  const handleNavigate = (pageId: string) => {
    setActivePageId(pageId);
    setMobileNavOpen(false);
    setActiveAnchor("");

    const url = new URL(window.location.href);
    url.searchParams.set("section", pageId);
    url.hash = "";
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return DOC_PAGES;
    return DOC_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(q) ||
        page.description.toLowerCase().includes(q) ||
        page.group.toLowerCase().includes(q) ||
        page.keywords.some((kw) => kw.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const groupedNav = useMemo(
    () =>
      DOC_GROUPS.map((group) => ({
        group,
        items: filteredPages.filter((page) => page.group === group),
      })).filter((section) => section.items.length > 0),
    [filteredPages],
  );

  const renderSidebarNav = () => (
    <nav aria-label="Design System Navigation" className="space-y-6">
      {groupedNav.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          No matching pages for &ldquo;{searchQuery}&rdquo;
        </div>
      ) : (
        groupedNav.map(({ group, items }) => {
          const GroupIcon = GROUP_ICONS[group];
          return (
            <div key={group} className="space-y-1.5">
              <div className="flex items-center gap-2 px-2.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                <GroupIcon className="size-3.5" />
                <span>{group}</span>
              </div>
              <ul className="space-y-0.5">
                {items.map((item) => {
                  const isActive = item.id === activePage.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors",
                          isActive
                            ? "bg-primary-subtle font-medium text-primary-subtle-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <span className="truncate">{item.title}</span>
                        {item.badge && (
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 font-mono text-[10px]",
                              isActive
                                ? "bg-primary/15 text-primary-subtle-foreground"
                                : "bg-secondary text-muted-foreground",
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })
      )}
    </nav>
  );

  const currentTocId = activeAnchor || activePage.toc[0]?.id || "";

  return (
    <div className="min-h-screen bg-background text-body">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileNavOpen ? <X /> : <Menu />}
            </Button>

            <button
              type="button"
              onClick={() => handleNavigate("overview")}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground shadow-xs">
                UI
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  Design System
                </span>
                <Badge variant="secondary" className="hidden sm:inline-flex">
                  {componentCount} components
                </Badge>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Input */}
            <div className="relative w-44 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-placeholder" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search docs..."
                aria-label="Search design system documentation"
                className="h-8 w-full rounded-md border border-input bg-muted/60 pr-10 pl-8 text-xs text-foreground placeholder:text-placeholder outline-none transition-colors focus:bg-background focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              />
              {!searchQuery && (
                <kbd className="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
                  /
                </kbd>
              )}
            </div>

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={
                isDark ? "Switch to light mode" : "Switch to dark mode"
              }
              className="h-8 gap-1.5 px-2.5 text-xs"
            >
              {isDark ? (
                <>
                  <Sun className="size-3.5" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="size-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 top-14 z-30 lg:hidden">
          <div
            className="absolute inset-0 bg-overlay/50 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative h-full w-72 overflow-y-auto border-r border-sidebar-border bg-sidebar p-5 shadow-lg">
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main 3-Column Documentation Grid */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_220px]">
        {/* Left Sticky Sidebar */}
        <aside className="hidden border-r border-sidebar-border bg-sidebar/50 lg:block">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-4 py-6">
            {renderSidebarNav()}

            <div className="mt-8 rounded-lg border border-border bg-card p-3.5 text-xs">
              <div className="font-medium text-foreground">
                Source Directory
              </div>
              <code className="mt-1 block font-mono text-[11px] text-primary">
                src/components/ui/
              </code>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                Primitives built with Base UI, CVA, and semantic Tailwind v4
                tokens.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Documentation Content */}
        <main className="min-w-0 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-4xl">
            {activePage.render({ onNavigate: handleNavigate })}

            {/* Prev / Next Footer Pagination */}
            <footer className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              {prevPage ? (
                <button
                  type="button"
                  onClick={() => handleNavigate(prevPage.id)}
                  className="group flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-primary/40 hover:bg-muted/40"
                >
                  <ChevronLeft className="size-4 text-muted-foreground transition-transform group-hover:-translate-x-0.5 group-hover:text-primary" />
                  <div>
                    <div className="text-[11px] text-muted-foreground">
                      Previous
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      {prevPage.title}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextPage && (
                <button
                  type="button"
                  onClick={() => handleNavigate(nextPage.id)}
                  className="group flex cursor-pointer items-center justify-end gap-3 rounded-xl border border-border bg-card px-4 py-3 text-right transition-colors hover:border-primary/40 hover:bg-muted/40"
                >
                  <div>
                    <div className="text-[11px] text-muted-foreground">
                      Next
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      {nextPage.title}
                    </div>
                  </div>
                  <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </button>
              )}
            </footer>
          </div>
        </main>

        {/* Right Sticky Table of Contents */}
        <aside className="hidden xl:block">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto px-5 py-10">
            <div className="space-y-3">
              <div className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                On This Page
              </div>
              <ul className="space-y-1.5 border-l border-border">
                {activePage.toc.map((item) => {
                  const isCurrent = currentTocId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setActiveAnchor(item.id)}
                        className={cn(
                          "-ml-px block border-l-2 py-1 pl-3 text-xs transition-colors",
                          isCurrent
                            ? "border-primary font-medium text-primary"
                            : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
