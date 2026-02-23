'use client'

import { useState } from 'react'
import { Layout } from '@/components/layout'
import { OrdersFilters } from '@/components/orders/orders-filters'
import { OrdersTable } from '@/components/orders/orders-table'

export default function OrdersPage() {
  const [filters, setFilters] = useState({
    phone: '',
    status: 'all',
    dateFrom: '',
    dateTo: '',
  })

  return (
    <Layout>
      <div className="p-6 md:p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground mb-1">
            Quản Lý Đơn Hàng
          </h1>
          <p className="text-sm text-muted-foreground">
            Xem và quản lý tất cả các đơn hàng của bạn
          </p>
        </div>

        {/* Filters */}
        <OrdersFilters filters={filters} onFiltersChange={setFilters} />

        {/* Orders Table */}
        <OrdersTable filters={filters} />
      </div>
    </Layout>
  )
}
