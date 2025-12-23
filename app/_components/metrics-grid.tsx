'use client'

import { ArrowUpIcon } from 'lucide-react'

interface Metric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
  color: string
  subtitle?: string
}

interface MetricsGridProps {
  metrics: Metric[]
}

export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className='flex flex-row items-start p-8 gap-16 w-full bg-white border border-[#615591] rounded-lg'>
      {metrics.map((metric, index) => (
        <div key={index} className='flex flex-col items-start gap-1 flex-1'>
          <span
            className='text-sm leading-[175%]'
            style={{
              color: '#1D1D1D',
              fontFamily: 'SF Compact Display',
            }}
          >
            {metric.label}
          </span>
          <div className='flex flex-col items-start gap-0'>
            <h3
              className='text-[32px] font-semibold leading-[38px]'
              style={{ color: '#3C2C63' }}
            >
              {metric.value}
            </h3>
            <div
              className={
                metric.subtitle ? 'flex flex-col gap-0' : 'flex items-center gap-1'
              }
            >
              <div className='flex items-center gap-1'>
                <ArrowUpIcon
                  className={`h-4 w-4 ${metric.trend === 'down' ? 'rotate-180' : ''}`}
                  style={{ color: metric.color }}
                />
                <span
                  className='text-base font-bold leading-[175%]'
                  style={{ color: metric.color }}
                >
                  {metric.change}
                </span>
              </div>
              {metric.subtitle && (
                <span
                  className='text-sm leading-[175%]'
                  style={{
                    color: '#5F6073',
                    fontFamily: 'SF Compact Display',
                  }}
                >
                  {metric.subtitle}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

