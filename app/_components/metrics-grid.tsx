'use client'

import { ArrowUpIcon } from 'lucide-react'
import type { Metric } from '@/lib/types/dashboard'

interface MetricsGridProps {
  metrics?: Metric[]
}

const METRIC_LABELS = ['ARR', 'CASH BALANCE', 'CASH BURN', 'OPEN AR'] as const

interface MetricItemProps {
  baseLabel: string
  metric?: Metric
}

function MetricItem({ baseLabel, metric }: MetricItemProps) {
  const value = metric?.value || null
  const change = metric?.change || null
  const trend = metric?.trend || 'up'
  const subtitle = metric?.subtitle
  const timePeriod = metric?.timePeriod
  const color = metric?.color || '#EB5757'
  const isEmpty = !value || value === '—'

  const finalLabel = timePeriod ? `${baseLabel} (${timePeriod})` : baseLabel

  return (
    <div className='flex flex-col items-start gap-1 flex-1 min-w-0'>
      <span className='text-[11px] lg:text-xs xl:text-sm leading-tight lg:leading-[175%] text-[#1D1D1D] font-[var(--font-compact)]'>
        {finalLabel}
      </span>
      <div className='flex flex-col items-start gap-0 w-full'>
        <h3 className='text-[22px] lg:text-[26px] xl:text-[32px] font-semibold leading-tight xl:leading-[38px] text-[#3C2C63]'>
          {value || '—'}
        </h3>
        {isEmpty ? (
          <span className='text-sm lg:text-base leading-[175%] text-[#5F6073] font-[var(--font-compact)]'>
            {change || '—'}
          </span>
        ) : (
          <div className='flex items-center gap-1 flex-wrap'>
            <div className='flex items-center gap-1'>
              <ArrowUpIcon
                className={`h-4 w-4 flex-shrink-0 text-sm ${trend === 'down' ? 'rotate-180' : ''}`}
                style={{ color }}
              />
              <span className='text-[12px] font-bold ' style={{ color }}>
                {change || '—'}
              </span>
            </div>
            {subtitle && (
              <>
                <span className='text-[12px] text-[#D2BFFB] '>{' | '}</span>
                <span className='text-[12px] text-[#5F6073] font-[var(--font-compact)]'>
                  {subtitle}
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function MetricsGrid({ metrics = [] }: MetricsGridProps) {
  return (
    <div className='flex flex-row items-start p-4 lg:p-6 xl:p-8 gap-3 lg:gap-5 xl:gap-10 2xl:gap-16 w-full bg-white border border-[#615591] rounded-lg'>
      {METRIC_LABELS.map((baseLabel, index) => {
        const metric = metrics.find((m) => m.label === baseLabel)
        return <MetricItem key={index} baseLabel={baseLabel} metric={metric} />
      })}
    </div>
  )
}
