'use client'

import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const chartData = [
  { month: 'Jan', orders: 400, quotes: 240 },
  { month: 'Feb', orders: 300, quotes: 221 },
  { month: 'Mar', orders: 200, quotes: 229 },
  { month: 'Apr', orders: 278, quotes: 200 },
  { month: 'May', orders: 189, quotes: 229 },
  { month: 'Jun', orders: 239, quotes: 200 },
]

export function OrdersChart() {
  return (
    <Card className="p-6 bg-white border border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Orders & Quotes Trend
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
            }}
            cursor={{ fill: 'rgba(0,0,0,0.02)' }}
          />
          <Legend />
          <Bar dataKey="orders" fill="#1e3a8a" name="Orders" />
          <Bar dataKey="quotes" fill="#93c5fd" name="Quotes" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
