import { defineConfig, presetIcons, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [
    presetWind3(),
    presetIcons({
      scale: 1.2,
      extraProperties: {
        display: 'inline-block',
        'vertical-align': 'middle',
      },
    }),
  ],
  shortcuts: {
    'card-panel':
      'rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow',
    'btn-primary':
      'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    'badge-status':
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
    'badge-pending':
      'badge-status bg-amber-50 text-amber-700 ring-amber-600/20',
    'badge-in-transit':
      'badge-status bg-blue-50 text-blue-700 ring-blue-600/20',
    'badge-delivered':
      'badge-status bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    'badge-cancelled':
      'badge-status bg-rose-50 text-rose-700 ring-rose-600/20',
  },
})
