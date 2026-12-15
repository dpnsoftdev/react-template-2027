import type { ReactNode } from "react";

import { BadgeDocs } from "./components/BadgeDocs";
import { ButtonDocs } from "./components/ButtonDocs";
import {
  ColorsDocs,
  ElevationDocs,
  TypographyDocs,
} from "./components/FoundationsDocs";
import { OverviewDocs } from "./components/OverviewDocs";
import { TableDocs } from "./components/TableDocs";

export type DocGroup = "Overview" | "Foundations" | "Components";

export interface TocItem {
  id: string;
  label: string;
}

export interface DocPageEntry {
  id: string;
  title: string;
  group: DocGroup;
  description: string;
  badge?: string;
  keywords: string[];
  toc: TocItem[];
  render: (helpers: { onNavigate: (id: string) => void }) => ReactNode;
}

export const DOC_GROUPS: DocGroup[] = ["Overview", "Foundations", "Components"];

/**
 * Registry of all UI Design System documentation pages.
 * To document a new primitive in src/components/ui, add one entry here.
 */
export const DOC_PAGES: DocPageEntry[] = [
  {
    id: "overview",
    title: "Introduction",
    group: "Overview",
    description: "Gallery of all UI primitives and design system conventions.",
    keywords: ["overview", "home", "gallery", "getting started", "intro"],
    toc: [
      { id: "components-gallery", label: "Components Gallery" },
      { id: "foundations-overview", label: "Design Foundations" },
      { id: "adding-components", label: "Adding Components" },
    ],
    render: ({ onNavigate }) => <OverviewDocs onNavigate={onNavigate} />,
  },
  {
    id: "colors",
    title: "Colors & Tokens",
    group: "Foundations",
    description: "Brand, surface, status, chart, and 15 utility hue tokens.",
    keywords: [
      "colors",
      "palette",
      "tokens",
      "theme",
      "evergreen",
      "volt",
      "dark",
    ],
    toc: [
      { id: "brand-colors", label: "Brand · Evergreen & Volt" },
      { id: "surface-colors", label: "Base & Surfaces" },
      { id: "status-colors", label: "Semantic Status" },
      { id: "chart-colors", label: "Chart Palette" },
      { id: "utility-hues", label: "Utility Hues (15)" },
    ],
    render: () => <ColorsDocs />,
  },
  {
    id: "typography",
    title: "Typography",
    group: "Foundations",
    description: "Inter Variable & Roboto Mono Variable font scale.",
    keywords: [
      "typography",
      "fonts",
      "inter",
      "roboto mono",
      "text",
      "heading",
    ],
    toc: [
      { id: "font-families", label: "Font Families" },
      { id: "type-scale", label: "Type Scale" },
    ],
    render: () => <TypographyDocs />,
  },
  {
    id: "elevation",
    title: "Radius & Elevation",
    group: "Foundations",
    description: "Border radius scale, shadows, and keyboard focus rings.",
    keywords: ["radius", "rounded", "shadow", "elevation", "focus", "ring"],
    toc: [
      { id: "border-radius", label: "Border Radius" },
      { id: "shadows", label: "Elevation Shadows" },
      { id: "focus-rings", label: "Focus Rings" },
    ],
    render: () => <ElevationDocs />,
  },
  {
    id: "badge",
    title: "Badge",
    group: "Components",
    description: "Semantic status pills, 3 sizes, dots, and polymorphic links.",
    badge: "9",
    keywords: ["badge", "pill", "tag", "status", "dot", "chip", "label"],
    toc: [
      { id: "playground", label: "Interactive Playground" },
      { id: "core-status", label: "Semantic Variants" },
      { id: "sizes", label: "Sizes" },
      { id: "custom-hues", label: "Custom Category Hues" },
      { id: "dot-icons", label: "Dot Indicators & Icons" },
      { id: "polymorphic", label: "Interactive Link Rendering" },
      { id: "api", label: "API Reference" },
    ],
    render: () => <BadgeDocs />,
  },
  {
    id: "button",
    title: "Button",
    group: "Components",
    description: "Action trigger with 8 variants, 6 sizes, icons, and states.",
    badge: "8",
    keywords: ["button", "action", "cta", "icon button", "link", "submit"],
    toc: [
      { id: "playground", label: "Interactive Playground" },
      { id: "variants", label: "Variants" },
      { id: "sizes", label: "Sizes" },
      { id: "with-icons", label: "With Icons" },
      { id: "states", label: "States" },
      { id: "api", label: "API Reference" },
    ],
    render: () => <ButtonDocs />,
  },
  {
    id: "table",
    title: "Table",
    group: "Components",
    description:
      "Pure HTML table primitive and composable TanStack Table v9 DataTable layer.",
    badge: "2 layers",
    keywords: [
      "table",
      "data table",
      "grid",
      "tanstack",
      "pagination",
      "sorting",
      "rows",
    ],
    toc: [
      { id: "data-table", label: "Interactive Data Table" },
      { id: "html-table", label: "Pure HTML Table" },
      { id: "states", label: "Loading & Empty States" },
      { id: "api", label: "API Reference" },
    ],
    render: () => <TableDocs />,
  },
];
