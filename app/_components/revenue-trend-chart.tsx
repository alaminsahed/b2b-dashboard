'use client'

import { RevenueChart, type RevenueChartData } from '@/components/revenue-chart'

interface RevenueTrendChartProps {
  data: RevenueChartData[]
}

export function RevenueTrendChart({ data }: RevenueTrendChartProps) {
  return (
    <div className='flex flex-col items-start gap-4 lg:gap-6 w-full rounded-lg'>
      <div className='flex justify-between items-start w-full gap-4'>
        <h2 className='text-xl lg:text-2xl font-medium leading-tight lg:leading-[29px] text-[#3C2C63]'>
          Revenue Trend
        </h2>
        <div className='flex items-center gap-6'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-0.5 bg-[#7940F3]' />
            <span className='text-sm leading-[175%] text-[#5F6073] font-[var(--font-compact)]'>
              Current
            </span>
          </div>
        </div>
      </div>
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
