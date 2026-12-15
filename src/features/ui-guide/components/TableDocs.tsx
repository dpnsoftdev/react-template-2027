import { useMemo, useState } from "react";
import {
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  tableFeatures,
  useTable,
  type PaginationState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import {
  Copy,
  ExternalLink,
  MoreVertical,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableToolbar,
} from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupIcon } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  DocPageHeader,
  PreviewCard,
  PropsTable,
  SectionHeading,
  type PropRow,
} from "./DocPrimitives";

type WorkOrderStatus =
  | "Complete"
  | "In progress"
  | "Scheduled"
  | "Blocked"
  | "Draft";

interface WorkOrder {
  id: string;
  code: string;
  asset: string;
  location: string;
  ownerName: string;
  ownerInitials: string;
  crew: string[];
  extraCrew?: number;
  status: WorkOrderStatus;
  amount: number;
  canCopy?: boolean;
  canDelete?: boolean;
  hasMore?: boolean;
}

const STATUS_BADGE_VARIANT: Record<WorkOrderStatus, BadgeVariant> = {
  Complete: "success",
  "In progress": "warning",
  Scheduled: "info",
  Blocked: "destructive",
  Draft: "secondary",
};

const WORK_ORDERS: WorkOrder[] = [
  {
    id: "wo-1",
    code: "WO - 123124",
    asset: "Gas Turbine 7HA.02",
    location: "Unit 3 · Greenville",
    ownerName: "Olivia Rhye",
    ownerInitials: "OR",
    crew: ["OF", "PB", "LS"],
    extraCrew: 2,
    status: "Complete",
    amount: 12480,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-2",
    code: "WO - 123125",
    asset: "Steam Turbine ST-2",
    location: "Unit 1 · Schenectady",
    ownerName: "Phoenix Baker",
    ownerInitials: "PB",
    crew: ["OF", "PB"],
    status: "In progress",
    amount: 8215.5,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-3",
    code: "WO - 123126",
    asset: "Generator GEN-14",
    location: "Bay 2 · Greenville",
    ownerName: "Lana Steiner",
    ownerInitials: "LS",
    crew: ["OF", "PB", "LS", "DW"],
    extraCrew: 6,
    status: "Scheduled",
    amount: 3960,
    canCopy: true,
  },
  {
    id: "wo-4",
    code: "WO - 123127",
    asset: "Onshore Wind 3.6-154",
    location: "T-22 · Amarillo",
    ownerName: "Demi Wilkinson",
    ownerInitials: "DW",
    crew: ["OF", "PB"],
    extraCrew: 1,
    status: "Blocked",
    amount: 21104.75,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-5",
    code: "WO - 123128",
    asset: "HRSG Module B",
    location: "Unit 3 · Greenville",
    ownerName: "Candice Wu",
    ownerInitials: "CW",
    crew: ["OF", "PB", "LS"],
    status: "Complete",
    amount: 5730.2,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-6",
    code: "WO - 123129",
    asset: "Transformer XFMR-08",
    location: "Substation 4 · Houston",
    ownerName: "Natali Craig",
    ownerInitials: "NC",
    crew: ["OF", "PB", "LS", "DW", "CW"],
    status: "Draft",
    amount: 940,
  },
  {
    id: "wo-7",
    code: "WO - 123130",
    asset: "Gas Turbine 9HA.01",
    location: "Unit 2 · Belfort",
    ownerName: "Drew Cano",
    ownerInitials: "DC",
    crew: ["DC", "OR", "PB"],
    extraCrew: 3,
    status: "Complete",
    amount: 16420,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-8",
    code: "WO - 123131",
    asset: "Substation Relay SR-04",
    location: "Grid East · Austin",
    ownerName: "Orlando Diggs",
    ownerInitials: "OD",
    crew: ["OD", "LS"],
    status: "In progress",
    amount: 4310.4,
    canCopy: true,
    canDelete: true,
  },
  {
    id: "wo-9",
    code: "WO - 123132",
    asset: "Cooling Tower CT-03",
    location: "Plant 1 · Atlanta",
    ownerName: "Andi Lane",
    ownerInitials: "AL",
    crew: ["AL", "CW", "NC"],
    extraCrew: 1,
    status: "Scheduled",
    amount: 6850,
    canCopy: true,
    hasMore: true,
  },
  {
    id: "wo-10",
    code: "WO - 123133",
    asset: "Offshore Wind Haliade-X",
    location: "Block 9 · North Sea",
    ownerName: "Kate Morrison",
    ownerInitials: "KM",
    crew: ["KM", "DW", "PB"],
    extraCrew: 4,
    status: "In progress",
    amount: 34250,
    canCopy: true,
    canDelete: true,
    hasMore: true,
  },
  {
    id: "wo-11",
    code: "WO - 123134",
    asset: "Switchgear Panel SG-12",
    location: "Substation 2 · Dallas",
    ownerName: "Olivia Rhye",
    ownerInitials: "OR",
    crew: ["OR", "NC"],
    status: "Complete",
    amount: 2190.8,
    canCopy: true,
  },
  {
    id: "wo-12",
    code: "WO - 123135",
    asset: "Battery Storage BESS-05",
    location: "Site C · Phoenix",
    ownerName: "Phoenix Baker",
    ownerInitials: "PB",
    crew: ["PB", "LS", "CW"],
    status: "Draft",
    amount: 1475,
    canCopy: true,
    canDelete: true,
  },
];

const workOrderTableFeatures = tableFeatures({
  rowSelectionFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
  },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const columnHelper = createColumnHelper<
  typeof workOrderTableFeatures,
  WorkOrder
>();

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const workOrderColumns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          !table.getIsAllPageRowsSelected() &&
          table.getIsSomePageRowsSelected()
        }
        onCheckedChange={(checked) => {
          table.toggleAllPageRowsSelected(checked);
        }}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.code}`}
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => {
          row.toggleSelected(checked);
        }}
      />
    ),
  }),
  columnHelper.accessor("code", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Work order" />
    ),
    cell: ({ getValue }) => (
      <button
        type="button"
        className="cursor-pointer font-medium text-primary hover:underline"
      >
        {getValue()}
      </button>
    ),
  }),
  columnHelper.accessor("asset", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Asset" />
    ),
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium text-foreground">
          {row.original.asset}
        </span>
        <span className="text-xs text-muted-foreground">
          {row.original.location}
        </span>
      </div>
    ),
  }),
  columnHelper.accessor("ownerName", {
    header: "Owner",
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar size="sm">
          <AvatarFallback>{row.original.ownerInitials}</AvatarFallback>
        </Avatar>
        <span className="text-foreground">{row.original.ownerName}</span>
      </div>
    ),
  }),
  columnHelper.display({
    id: "crew",
    header: "Crew",
    cell: ({ row }) => (
      <AvatarGroup>
        {row.original.crew.map((initials) => (
          <Avatar key={initials} size="sm">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
        {row.original.extraCrew ? (
          <AvatarGroupCount className="size-6 text-[10px]">
            +{row.original.extraCrew}
          </AvatarGroupCount>
        ) : null}
      </AvatarGroup>
    ),
  }),
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <Badge variant={STATUS_BADGE_VARIANT[status]} size="sm" dot>
          {status}
        </Badge>
      );
    },
  }),
  columnHelper.accessor("amount", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" align="right" />
    ),
    cell: ({ getValue }) => (
      <div className="text-right tabular-nums text-foreground">
        {currencyFormatter.format(getValue())}
      </div>
    ),
  }),
  columnHelper.display({
    id: "report",
    header: "Report",
    cell: () => (
      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-foreground hover:text-primary"
      >
        <span>Report</span>
        <ExternalLink className="size-3.5 text-muted-foreground" />
      </button>
    ),
  }),
  columnHelper.display({
    id: "assign",
    header: "",
    cell: () => (
      <Button type="button" variant="outline" size="sm" className="h-7 px-2.5 text-xs">
        Assign
      </Button>
    ),
  }),
  columnHelper.display({
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <div className="flex items-center gap-0.5 text-muted-foreground">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="size-7 text-muted-foreground hover:text-foreground"
          aria-label={`Edit ${row.original.code}`}
        >
          <Pencil className="size-3.5" />
        </Button>
        {row.original.canCopy && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-7 text-muted-foreground hover:text-foreground"
            aria-label={`Duplicate ${row.original.code}`}
          >
            <Copy className="size-3.5" />
          </Button>
        )}
        {row.original.canDelete && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-7 text-muted-foreground hover:text-destructive"
            aria-label={`Delete ${row.original.code}`}
          >
            <Trash2 className="size-3.5" />
          </Button>
        )}
        {row.original.hasMore && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="size-7 text-muted-foreground hover:text-foreground"
            aria-label={`More actions for ${row.original.code}`}
          >
            <MoreVertical className="size-3.5" />
          </Button>
        )}
      </div>
    ),
  }),
]);

const STATIC_INVOICES = [
  {
    invoice: "INV-001",
    customer: "Greenville Power Plant",
    status: "Complete" as const,
    amount: "$12,480.00",
  },
  {
    invoice: "INV-002",
    customer: "Schenectady Grid Ops",
    status: "In progress" as const,
    amount: "$8,215.50",
  },
  {
    invoice: "INV-003",
    customer: "Amarillo Wind Farm",
    status: "Scheduled" as const,
    amount: "$3,960.00",
  },
];

const DATA_TABLE_PROPS: PropRow[] = [
  {
    name: "table",
    type: "ReactTable<TFeatures, TData, TSelected>",
    required: true,
    description:
      "TanStack Table v9 instance created via useTable(). Works with client-side or manual server-side models.",
  },
  {
    name: "isLoading",
    type: "boolean",
    defaultValue: "false",
    description:
      "Renders skeleton rows matching the visible leaf column count without layout shift.",
  },
  {
    name: "skeletonRows",
    type: "number",
    defaultValue: "5",
    description: "Number of placeholder rows rendered while isLoading is true.",
  },
  {
    name: "emptyState",
    type: "ReactNode",
    defaultValue: '"No results found."',
    description:
      "Custom content rendered inside a full-width cell when the row model is empty.",
  },
  {
    name: "onRowClick",
    type: "(row: TData) => void",
    description:
      "Optional row click handler. Ignores clicks originating from interactive controls inside cells.",
  },
  {
    name: "children",
    type: "ReactNode",
    description:
      "Optional footer slot (e.g. DataTablePagination) rendered flush inside the bordered card frame.",
  },
];

const PAGINATION_PROPS: PropRow[] = [
  {
    name: "table",
    type: "ReactTable<TFeatures, TData, TSelected>",
    required: true,
    description:
      "TanStack Table v9 instance with rowPaginationFeature registered in tableFeatures().",
  },
  {
    name: "pageSizeOptions",
    type: "ReadonlyArray<number>",
    defaultValue: "[10, 20, 50, 100]",
    description: "Selectable page sizes rendered in the Page Size Select menu.",
  },
  {
    name: "showSelectedCount",
    type: "boolean",
    defaultValue: "false",
    description:
      "Shows the selected row count on the left side when rowSelectionFeature is active.",
  },
  {
    name: "className",
    type: "string",
    description: "Additional Tailwind classes merged via cn().",
  },
];

const COLUMN_HEADER_PROPS: PropRow[] = [
  {
    name: "column",
    type: "Column<TFeatures, TData, TValue>",
    required: true,
    description:
      "Column instance from TanStack Table header context. Renders plain text when sorting is disabled.",
  },
  {
    name: "title",
    type: "string",
    required: true,
    description: "Column label displayed inside the header cell.",
  },
  {
    name: "align",
    type: '"left" | "right"',
    defaultValue: '"left"',
    description:
      'Controls label alignment and icon placement. When "right", places the sort icon to the left of the title.',
  },
];

const DATA_TABLE_CODE = `import {
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableToolbar,
} from "@/components/ui/data-table";

const features = tableFeatures({
  rowSelectionFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});

const helper = createColumnHelper<typeof features, WorkOrder>();
const columns = helper.columns([
  helper.accessor("code", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Work order" />
    ),
  }),
  helper.accessor("amount", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" align="right" />
    ),
  }),
]);

export function WorkOrdersTable({ data }: { data: WorkOrder[] }) {
  const table = useTable({
    features,
    data,
    columns,
    initialState: { pagination: { pageIndex: 0, pageSize: 20 } },
  });

  return (
    <div className="space-y-3">
      <DataTableToolbar>{/* Search InputGroup & filters */}</DataTableToolbar>
      <DataTable table={table}>
        <DataTablePagination table={table} showSelectedCount />
      </DataTable>
    </div>
  );
}`;

const STATIC_TABLE_CODE = `import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function InvoiceSummaryTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium text-foreground">INV-001</TableCell>
          <TableCell>Greenville Power Plant</TableCell>
          <TableCell>
            <Badge variant="success" size="sm" dot>Complete</Badge>
          </TableCell>
          <TableCell className="text-right tabular-nums">$12,480.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right tabular-nums">$24,655.50</TableCell>
        </TableRow>
      </TableFooter>
      <TableCaption>Static HTML table without TanStack Table.</TableCaption>
    </Table>
  );
}`;

const STATES_CODE = `<DataTable table={table} isLoading skeletonRows={4} />

<DataTable
  table={emptyTable}
  emptyState="No work orders match your current filters."
/>`;

export function TableDocs() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(false);
  const [showSelectedCount, setShowSelectedCount] = useState(true);
  const [sorting, setSorting] = useState<SortingState>([
    { id: "code", desc: false },
  ]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({
    "wo-2": true,
  });
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 6,
  });

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();
    return WORK_ORDERS.filter((item) => {
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchesQuery =
        !query ||
        item.code.toLowerCase().includes(query) ||
        item.asset.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.ownerName.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [search, statusFilter]);

  const table = useTable({
    features: workOrderTableFeatures,
    data: filteredData,
    columns: workOrderColumns,
    getRowId: (row) => row.id,
    state: {
      sorting,
      rowSelection,
      pagination,
    },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
  });

  const emptyTable = useTable({
    features: workOrderTableFeatures,
    data: [],
    columns: workOrderColumns,
    getRowId: (row) => row.id,
  });

  return (
    <div className="space-y-12">
      <DocPageHeader
        category="Components"
        title="Table & Data Table"
        description="Two-layer table architecture: a pure semantic HTML Table primitive for static layouts and a composable TanStack Table v9 DataTable layer with sorting, selection, pagination, and loading skeletons."
        filePath="src/components/ui/table.tsx · src/components/ui/data-table/"
        importCode='import { DataTable, DataTableColumnHeader, DataTablePagination, DataTableToolbar } from "@/components/ui/data-table";'
        badges={[
          { label: "TanStack Table v9", variant: "default" },
          { label: "Quartz Tokens", variant: "secondary" },
          { label: "Light & Dark", variant: "outline" },
        ]}
      />

      {/* Interactive Data Table */}
      <section className="space-y-4">
        <SectionHeading
          id="data-table"
          title="Interactive Data Table"
          description="Full Quartz-styled TanStack Table v9 composition featuring sortable headers (left & right aligned), row selection, badges, avatar stacks, toolbar filtering, and flush pagination."
        />

        <PreviewCard
          title="Work Orders Data Table"
          description="Try sorting columns, toggling selection checkboxes, filtering by status, or simulating loading."
          code={DATA_TABLE_CODE}
          stageClassName="block p-4 sm:p-6"
          headerActions={
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant={isLoading ? "default" : "outline"}
                size="sm"
                className="h-7 px-2.5 text-xs"
                onClick={() => setIsLoading((prev) => !prev)}
              >
                {isLoading ? "Loading: On" : "Skeleton"}
              </Button>
              <Button
                type="button"
                variant={showSelectedCount ? "secondary" : "outline"}
                size="sm"
                className="h-7 px-2.5 text-xs"
                onClick={() => setShowSelectedCount((prev) => !prev)}
              >
                Selection count
              </Button>
            </div>
          }
        >
          <div className="space-y-3">
            <DataTableToolbar>
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <InputGroup className="w-full max-w-xs">
                  <InputGroupIcon>
                    <Search />
                  </InputGroupIcon>
                  <Input
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
                    }}
                    placeholder="Search work orders, assets, owners..."
                    aria-label="Search work orders"
                  />
                </InputGroup>

                <Select
                  value={statusFilter}
                  onValueChange={(value) => {
                    if (value !== null) {
                      setStatusFilter(value);
                      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
                    }
                  }}
                >
                  <SelectTrigger
                    size="md"
                    aria-label="Filter by status"
                    className="w-36"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    <SelectItem value="Complete">Complete</SelectItem>
                    <SelectItem value="In progress">In progress</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Blocked">Blocked</SelectItem>
                    <SelectItem value="Draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {(search || statusFilter !== "all") && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setStatusFilter("all");
                    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
                  }}
                >
                  Reset filters
                </Button>
              )}
            </DataTableToolbar>

            <DataTable
              table={table}
              isLoading={isLoading}
              skeletonRows={6}
              emptyState="No work orders match your current search or filter."
            >
              <DataTablePagination
                table={table}
                pageSizeOptions={[6, 10, 20, 50]}
                showSelectedCount={showSelectedCount}
              />
            </DataTable>
          </div>
        </PreviewCard>
      </section>

      {/* Pure HTML Table Primitive */}
      <section className="space-y-4">
        <SectionHeading
          id="html-table"
          title="Pure HTML Table Primitive"
          description="Domain-agnostic semantic table parts from src/components/ui/table.tsx with zero dependency on TanStack Table. Ideal for compact summaries, specs, and static lists."
        />

        <PreviewCard
          title="Static Table with Footer & Caption"
          description="Uses exact 48px header, 42px body rows, header column dividers, and focus-visible cell rings."
          code={STATIC_TABLE_CODE}
          stageClassName="block p-4 sm:p-6"
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {STATIC_INVOICES.map((item) => (
                <TableRow key={item.invoice}>
                  <TableCell
                    tabIndex={0}
                    className="font-medium text-foreground"
                  >
                    {item.invoice}
                  </TableCell>
                  <TableCell tabIndex={0}>{item.customer}</TableCell>
                  <TableCell tabIndex={0}>
                    <Badge
                      variant={STATUS_BADGE_VARIANT[item.status]}
                      size="sm"
                      dot
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell
                    tabIndex={0}
                    className="text-right tabular-nums text-foreground"
                  >
                    {item.amount}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>Total</TableCell>
                <TableCell className="text-right tabular-nums">
                  $24,655.50
                </TableCell>
              </TableRow>
            </TableFooter>
            <TableCaption>
              Click or tab into body cells to preview the focus-visible inset
              ring.
            </TableCaption>
          </Table>
        </PreviewCard>
      </section>

      {/* Loading & Empty States */}
      <section className="space-y-4">
        <SectionHeading
          id="states"
          title="Loading & Empty States"
          description="Built-in skeleton rows preserve column alignment during refetches, while emptyState renders a clean centered placeholder."
        />

        <PreviewCard
          title="Empty State Preview"
          description="Spans all visible leaf columns automatically."
          code={STATES_CODE}
          stageClassName="block p-4 sm:p-6"
        >
          <DataTable
            table={emptyTable}
            emptyState="No work orders found. Adjust your filters or create a new work order."
          />
        </PreviewCard>
      </section>

      {/* API Reference */}
      <section className="space-y-6">
        <SectionHeading
          id="api"
          title="API Reference"
          description="Props for the composable TanStack Table v9 layer exported from @/components/ui/data-table."
        />

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">DataTable</h3>
          <PropsTable rows={DATA_TABLE_PROPS} />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            DataTableColumnHeader
          </h3>
          <PropsTable rows={COLUMN_HEADER_PROPS} />
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            DataTablePagination
          </h3>
          <PropsTable rows={PAGINATION_PROPS} />
        </div>
      </section>
    </div>
  );
}
