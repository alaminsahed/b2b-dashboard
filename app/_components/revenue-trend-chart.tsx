'use client'

import { RevenueChart, type RevenueChartData } from '@/components/revenue-chart'

const chartData: RevenueChartData[] = [
  { month: 'January 2025', value: 450000 },
  { month: 'February 2025', value: 350000 },
  { month: 'March 2025', value: 100000 },
  { month: 'April 2025', value: 480000 },
  { month: 'May 2025', value: 350000 },
  { month: 'June 2025', value: 450000 },
]

export function RevenueTrendChart() {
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
          data={chartData}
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
