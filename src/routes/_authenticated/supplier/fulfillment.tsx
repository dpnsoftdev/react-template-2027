import { createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/Badge'

const FULFILLMENT_QUEUE = [
  {
    orderId: 'ORD-5102',
    buyer: 'Pacific Retail Group',
    skuCount: 12,
    priority: 'Express',
    stage: 'pending' as const,
    stageLabel: 'Awaiting Pick',
  },
  {
    orderId: 'ORD-5103',
    buyer: 'Metro Supply Co.',
    skuCount: 6,
    priority: 'Standard',
    stage: 'in-transit' as const,
    stageLabel: 'Packing',
  },
  {
    orderId: 'ORD-5104',
    buyer: 'Apex Electronics',
    skuCount: 24,
    priority: 'Express',
    stage: 'delivered' as const,
    stageLabel: 'Ready to Ship',
  },
  {
    orderId: 'ORD-5105',
    buyer: 'Horizon Hardware',
    skuCount: 4,
    priority: 'Standard',
    stage: 'pending' as const,
    stageLabel: 'Awaiting Pick',
  },
] as const

function SupplierFulfillmentPage() {
  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          <span className="i-lucide-clipboard-check text-xs" aria-hidden="true" />
          Supplier Workspace
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Order Fulfillment
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Pick, pack, and stage incoming buyer orders before carrier dispatch.
        </p>
      </div>

      <div className="card-panel p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Line Items</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Fulfillment Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {FULFILLMENT_QUEUE.map((row) => (
                <tr key={row.orderId} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5 font-mono font-medium text-slate-900">
                    {row.orderId}
                  </td>
                  <td className="px-4 py-3.5">{row.buyer}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.skuCount} SKUs</td>
                  <td className="px-4 py-3.5">{row.priority}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant={row.stage}>{row.stageLabel}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/_authenticated/supplier/fulfillment')({
  component: SupplierFulfillmentPage,
})
