import { queryOptions } from '@tanstack/react-query'
import {
  OrderListResponseSchema,
  type Order,
  type OrderFilters,
  type OrderListResponse,
} from '@/features/orders/schemas/orderSchemas'

const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    trackingNumber: 'TRK-2026-88412',
    customerName: 'Nguyen Minh Anh',
    destination: 'Ho Chi Minh City, VN',
    carrier: 'GHN Express',
    status: 'in_transit',
    totalAmount: 149.5,
    estimatedDelivery: '2026-12-04',
    updatedAt: '2026-12-02T07:30:00Z',
  },
  {
    id: 'ord-1002',
    trackingNumber: 'TRK-2026-88413',
    customerName: 'Tran Quoc Bao',
    destination: 'Ha Noi, VN',
    carrier: 'Viettel Post',
    status: 'delivered',
    totalAmount: 89.0,
    estimatedDelivery: '2026-12-01',
    updatedAt: '2026-12-01T15:12:00Z',
  },
  {
    id: 'ord-1003',
    trackingNumber: 'TRK-2026-88414',
    customerName: 'Le Thu Ha',
    destination: 'Da Nang, VN',
    carrier: 'J&T Express',
    status: 'pending',
    totalAmount: 235.75,
    estimatedDelivery: '2026-12-06',
    updatedAt: '2026-12-02T08:05:00Z',
  },
  {
    id: 'ord-1004',
    trackingNumber: 'TRK-2026-88415',
    customerName: 'Pham Gia Huy',
    destination: 'Can Tho, VN',
    carrier: 'GHN Express',
    status: 'cancelled',
    totalAmount: 64.2,
    estimatedDelivery: '2026-12-05',
    updatedAt: '2026-12-01T11:40:00Z',
  },
  {
    id: 'ord-1005',
    trackingNumber: 'TRK-2026-88416',
    customerName: 'Vo Khanh Linh',
    destination: 'Hai Phong, VN',
    carrier: 'DHL eCommerce',
    status: 'in_transit',
    totalAmount: 420.0,
    estimatedDelivery: '2026-12-03',
    updatedAt: '2026-12-02T06:15:00Z',
  },
  {
    id: 'ord-1006',
    trackingNumber: 'TRK-2026-88417',
    customerName: 'Do Hoang Nam',
    destination: 'Nha Trang, VN',
    carrier: 'Viettel Post',
    status: 'delivered',
    totalAmount: 178.9,
    estimatedDelivery: '2026-11-30',
    updatedAt: '2026-11-30T17:22:00Z',
  },
]

async function fetchOrders(filters: OrderFilters): Promise<OrderListResponse> {
  // Replace mock implementation with real API call once backend is ready:
  // import { http } from '@/lib/http'
  // const data = await http.get<unknown, unknown>('/orders', { params: filters })
  // return OrderListResponseSchema.parse(data)

  const normalizedQuery = filters.search?.toLowerCase()

  const filtered = MOCK_ORDERS.filter((order) => {
    if (filters.status && order.status !== filters.status) {
      return false
    }
    if (normalizedQuery) {
      const haystack = [
        order.trackingNumber,
        order.customerName,
        order.destination,
        order.carrier,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(normalizedQuery)
    }
    return true
  })

  const startIndex = (filters.page - 1) * filters.pageSize
  const items = filtered.slice(startIndex, startIndex + filters.pageSize)

  return OrderListResponseSchema.parse({
    items,
    total: filtered.length,
    page: filters.page,
    pageSize: filters.pageSize,
  })
}

export const orderQueries = {
  all: () => ['orders'] as const,
  list: (filters: OrderFilters) =>
    queryOptions({
      queryKey: [...orderQueries.all(), 'list', filters] as const,
      queryFn: () => fetchOrders(filters),
    }),
}
