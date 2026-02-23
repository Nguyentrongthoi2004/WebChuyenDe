'use client'

import { Layout } from '@/components/layout'
import { Card } from '@/components/ui/card'
import { OrdersChart } from '@/components/charts/orders-chart'
import { InventoryChart } from '@/components/charts/inventory-chart'
import { TrendingUp, Package, ShoppingCart, Users } from 'lucide-react'

export default function Dashboard() {
  return (
    <Layout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back. Here's your manufacturing overview.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-white border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Active Orders
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  1,248
                </p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% from last month
                </p>
              </div>
              <ShoppingCart className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 bg-white border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Pending Quotes
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  342
                </p>
                <p className="text-xs text-amber-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +5% this week
                </p>
              </div>
              <Package className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 bg-white border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Inventory Units
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  8,492
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  Across 24 locations
                </p>
              </div>
              <Package className="w-10 h-10 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 bg-white border border-border">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  Active Customers
                </p>
                <p className="text-2xl font-semibold text-foreground">
                  486
                </p>
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +8 new customers
                </p>
              </div>
              <Users className="w-10 h-10 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <OrdersChart />
          <InventoryChart />
        </div>

        {/* Recent Activity */}
        <Card className="p-6 bg-white border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {[
              {
                action: 'Order #PO-2024-001 confirmed',
                time: '2 hours ago',
              },
              {
                action: 'Quote QT-2024-156 sent to Customer ABC',
                time: '4 hours ago',
              },
              {
                action: 'Inventory replenishment completed',
                time: '1 day ago',
              },
              {
                action: 'Customer XYZ registered',
                time: '2 days ago',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                <p className="text-sm text-foreground">{item.action}</p>
                <p className="text-xs text-muted-foreground">{item.time}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Layout>
  )
}
