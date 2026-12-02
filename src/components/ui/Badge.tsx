import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type BadgeVariant =
  | 'default'
  | 'pending'
  | 'in-transit'
  | 'delivered'
  | 'cancelled'

export interface BadgeProps {
  variant?: BadgeVariant
  className?: string
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'badge-status bg-slate-100 text-slate-700 ring-slate-600/20',
  pending: 'badge-pending',
  'in-transit': 'badge-in-transit',
  delivered: 'badge-delivered',
  cancelled: 'badge-cancelled',
}

export function Badge({
  variant = 'default',
  className,
  children,
}: BadgeProps) {
  return <span className={cn(variantClasses[variant], className)}>{children}</span>
}
