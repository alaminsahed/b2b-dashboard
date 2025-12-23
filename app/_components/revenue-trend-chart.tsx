'use client'

import { RevenueChart, type RevenueChartData } from '@/components/revenue-chart'

interface RevenueTrendChartProps {
  data: RevenueChartData[]
}

export function RevenueTrendChart({ data }: RevenueTrendChartProps) {
  return (
    <div className='flex flex-col items-start gap-6 w-full rounded-lg'>
      <div className='flex justify-between items-start w-full'>
        <h2
          className='text-2xl font-medium leading-[29px]'
          style={{ color: '#3C2C63' }}
        >
          Revenue Trend
        </h2>
        <div className='flex items-center gap-6'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-0.5' style={{ background: '#7940F3' }} />
            <span
              className='text-sm leading-[175%]'
              style={{
                color: '#5F6073',
                fontFamily: 'SF Compact Display',
              }}
            >
              Current
            </span>
          </div>
        </div>
      </div>

      {/* Reusable Chart Component */}
      <div className='w-full'>
        <RevenueChart
          data={data}
          height={412}
          strokeColor='#7940F3'
          fillColor='#4C00EE'
          yAxisFormatter={(value) => `$${value / 1000}k`}
          tooltipValueFormatter={(value) => `$${value.toLocaleString()}`}
        />
      </div>
    </div>
  )
}
