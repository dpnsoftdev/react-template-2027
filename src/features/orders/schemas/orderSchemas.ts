import { z } from 'zod'

export const OrderStatusSchema = z.enum([
  'pending',
  'in_transit',
  'delivered',
  'cancelled',
])

export const OrderSchema = z.object({
  id: z.string(),
  trackingNumber: z.string(),
  customerName: z.string(),
  destination: z.string(),
  carrier: z.string(),
  status: OrderStatusSchema,
  totalAmount: z.number().nonnegative(),
  estimatedDelivery: z.string(),
  updatedAt: z.string(),
})

export const OrderListResponseSchema = z.object({
  items: z.array(OrderSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
})

export const OrderSearchSchema = z.object({
  page: z.number().int().positive().default(1).catch(1),
  pageSize: z.number().int().min(1).max(100).default(10).catch(10),
  status: OrderStatusSchema.optional().catch(undefined),
  search: z.string().trim().optional().catch(undefined),
})

export const orderSearchSchema = OrderSearchSchema

export type OrderStatus = z.infer<typeof OrderStatusSchema>
export type Order = z.infer<typeof OrderSchema>
export type OrderListResponse = z.infer<typeof OrderListResponseSchema>
export type OrderSearch = z.infer<typeof OrderSearchSchema>
export type OrderFilters = OrderSearch
