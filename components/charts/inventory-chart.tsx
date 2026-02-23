'use client'

import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const lineData = [
  { week: 'Week 1', inventory: 4000, demand: 2400 },
  { week: 'Week 2', inventory: 3800, demand: 2210 },
  { week: 'Week 3', inventory: 4200, demand: 2290 },
  { week: 'Week 4', inventory: 3900, demand: 2000 },
]

export function InventoryChart() {
  return (
    <Card className="p-6 bg-white border border-border">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Inventory vs Demand
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={lineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="week" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
            }}
            cursor={{ fill: 'rgba(0,0,0,0.02)' }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="inventory"
            stroke="#1e3a8a"
            name="Inventory"
            dot={false}
            isAnimationActive={false}
          />
          <Line
            type="monotone"
            dataKey="demand"
            stroke="#fb923c"
            name="Demand"
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
