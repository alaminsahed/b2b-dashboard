"use client"

import { Card } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "January 2025", value: 325000 },
  { month: "February 2025", value: 290000 },
  { month: "March 2025", value: 265000 },
  { month: "April 2025", value: 490000 },
  { month: "May 2025", value: 360000 },
  { month: "June 2025", value: 485000 },
]

export function RevenueChart() {
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Revenue Trend</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <div className="h-px w-6 bg-accent" />
          Current
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
            tickFormatter={(value) => `$${value / 1000}k`}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-popover p-2 shadow-lg">
                    <p className="text-xs font-medium text-popover-foreground">{payload[0].payload.month}</p>
                    <p className="text-sm font-bold text-popover-foreground">
                      Open AR: ${(payload[0].value as number).toLocaleString()}
                    </p>
                  </div>
                )
              }
              return null
            }}
          />
          <Area type="monotone" dataKey="value" stroke="hsl(var(--accent))" strokeWidth={2} fill="url(#colorValue)" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
