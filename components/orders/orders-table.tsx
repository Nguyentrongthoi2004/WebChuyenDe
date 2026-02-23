'use client'

import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './status-badge'
import { ChevronRight } from 'lucide-react'

interface Order {
  id: string
  customerId: string
  customerName: string
  customerPhone: string
  date: string
  amount: number
  status: 'pending' | 'in_production' | 'completed'
}

// Mock data - replace with real API call
const mockOrders: Order[] = [
  {
    id: 'ORD-2024-001',
    customerId: 'CUST-001',
    customerName: 'Nguyễn Văn A',
    customerPhone: '0901234567',
    date: '2024-02-20',
    amount: 15500000,
    status: 'pending',
  },
  {
    id: 'ORD-2024-002',
    customerId: 'CUST-002',
    customerName: 'Trần Thị B',
    customerPhone: '0912345678',
    date: '2024-02-19',
    amount: 28750000,
    status: 'in_production',
  },
  {
    id: 'ORD-2024-003',
    customerId: 'CUST-003',
    customerName: 'Phạm Văn C',
    customerPhone: '0923456789',
    date: '2024-02-18',
    amount: 9800000,
    status: 'completed',
  },
  {
    id: 'ORD-2024-004',
    customerId: 'CUST-004',
    customerName: 'Lê Thị D',
    customerPhone: '0934567890',
    date: '2024-02-17',
    amount: 42300000,
    status: 'in_production',
  },
  {
    id: 'ORD-2024-005',
    customerId: 'CUST-005',
    customerName: 'Hoàng Văn E',
    customerPhone: '0945678901',
    date: '2024-02-16',
    amount: 19200000,
    status: 'completed',
  },
  {
    id: 'ORD-2024-006',
    customerId: 'CUST-006',
    customerName: 'Đỗ Thị F',
    customerPhone: '0956789012',
    date: '2024-02-15',
    amount: 31500000,
    status: 'pending',
  },
  {
    id: 'ORD-2024-007',
    customerId: 'CUST-007',
    customerName: 'Vũ Văn G',
    customerPhone: '0967890123',
    date: '2024-02-14',
    amount: 24800000,
    status: 'completed',
  },
  {
    id: 'ORD-2024-008',
    customerId: 'CUST-008',
    customerName: 'Bùi Thị H',
    customerPhone: '0978901234',
    date: '2024-02-13',
    amount: 55200000,
    status: 'in_production',
  },
]

interface OrdersTableProps {
  filters: {
    phone: string
    status: string
    dateFrom: string
    dateTo: string
  }
}

export function OrdersTable({ filters }: OrdersTableProps) {
  const filteredOrders = useMemo(() => {
    return mockOrders.filter((order) => {
      // Filter by phone
      if (filters.phone && !order.customerPhone.includes(filters.phone)) {
        return false
      }

      // Filter by status
      if (filters.status !== 'all' && order.status !== filters.status) {
        return false
      }

      // Filter by date range
      if (filters.dateFrom && order.date < filters.dateFrom) {
        return false
      }
      if (filters.dateTo && order.date > filters.dateTo) {
        return false
      }

      return true
    })
  }, [filters])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date)
  }

  return (
    <div className="bg-white border border-border rounded-lg overflow-hidden">
      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-border bg-gray-50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Mã Đơn Hàng
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Khách Hàng
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Ngày Tạo
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Tổng Tiền
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Trạng Thái
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Hành Động
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-border">
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {/* Order ID */}
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-foreground">
                        {order.id}
                      </span>
                    </div>
                  </td>

                  {/* Customer Name */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {order.customerName}
                      </span>
                      <span className="text-xs text-muted-foreground mt-0.5">
                        {order.customerPhone}
                      </span>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-foreground">
                      {formatDate(order.date)}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-foreground">
                      {formatCurrency(order.amount)}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge status={order.status} />
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:bg-primary/5 h-8 px-3"
                    >
                      Xem Chi Tiết
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <p className="text-sm text-muted-foreground mb-1">
                      Không tìm thấy đơn hàng nào
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Thử thay đổi bộ lọc để xem kết quả khác
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer - Record Count */}
      <div className="border-t border-border bg-gray-50 px-6 py-3 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Hiển thị <span className="font-semibold">{filteredOrders.length}</span> đơn hàng
        </p>
      </div>
    </div>
  )
}
