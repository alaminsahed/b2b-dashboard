'use client'

import { useId } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export interface RevenueChartData {
  month: string
  value: number
}

interface RevenueChartProps {
  data: RevenueChartData[]
  height?: number
  strokeColor?: string
  fillColor?: string
  yAxisFormatter?: (value: number) => string
  tooltipLabelFormatter?: (label: string) => string
  tooltipValueFormatter?: (value: number) => string
}

export function RevenueChart({
  data,
  height = 412,
  strokeColor = '#7940F3',
  fillColor = '#4C00EE',
  yAxisFormatter = (value) => `$${value / 1000}k`,
  tooltipLabelFormatter = (label) => label,
  tooltipValueFormatter = (value) => `$${value.toLocaleString()}`,
}: RevenueChartProps) {
  const gradientId = useId()

  return (
    <ResponsiveContainer width='100%' height={height}>
      <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1='0%' y1='0%' x2='0%' y2='100%'>
            <stop offset='0%' stopColor={fillColor} stopOpacity={0.46} />
            <stop offset='100%' stopColor={fillColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray='3 3'
          vertical={false}
          stroke='#E7E7ED'
          opacity={1}
        />
        <XAxis
          dataKey='month'
          axisLine={false}
          tickLine={false}
          tick={{
            fill: '#615591',
            fontSize: 12,
            fontFamily: 'SF Compact Text',
            fontWeight: 400,
          }}
          interval={0}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{
            fill: '#9797A4',
            fontSize: 12,
            fontFamily: 'SF Compact Display',
          }}
          tickFormatter={yAxisFormatter}
        />
        <Tooltip
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              return (
                <div
                  className='rounded-lg border p-3 shadow-lg'
                  style={{
                    backgroundColor: '#1D1D1D',
                    borderColor: '#E7E7ED',
                  }}
                >
                  <p
                    className='text-xs font-medium mb-1'
                    style={{ color: '#C1C1CE', fontFamily: 'SF Compact Text' }}
                  >
                    {tooltipLabelFormatter(label)}
                  </p>
                  <p className='text-sm font-bold' style={{ color: '#FFFFFF' }}>
                    Open AP: {tooltipValueFormatter(payload[0].value as number)}
                  </p>
                </div>
              )
            }
            return null
          }}
        />
        <Area
          type='monotone'
          dataKey='value'
          stroke={strokeColor}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
