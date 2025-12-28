'use client'

import { AlertCircle, CheckCircle2 } from 'lucide-react'

interface OverviewHeaderProps {
  onAlertClick?: () => void
  itemsCount?: number
}

export function OverviewHeader({
  onAlertClick,
  itemsCount = 0,
}: OverviewHeaderProps) {
  const isEmpty = itemsCount === 0

  return (
    <div className='flex flex-col items-start gap-4 w-full'>
      <div className='flex items-center justify-between w-full gap-4'>
        <h1 className='text-2xl lg:text-[28px] xl:text-[32px] font-semibold leading-tight lg:leading-[38px] text-[#3C2C63]'>
          Overview
        </h1>
        {isEmpty ? (
          <button className='flex items-center gap-2 rounded-lg border border-[#14A877]/30 px-3 lg:px-4 py-2 cursor-default whitespace-nowrap'>
            <CheckCircle2 className='h-4 w-4 lg:h-5 lg:w-5 text-[#14A877] shrink-0' />
            <span className='text-xs lg:text-sm font-medium text-[#14A877]'>
              No pending issues
            </span>
          </button>
        ) : (
          <button
            onClick={onAlertClick}
            className='flex items-center gap-2 rounded-lg border border-[#FF5E3A]/30 px-3 lg:px-4 py-2 hover:bg-[#FF5E3A]/20 transition-colors cursor-pointer whitespace-nowrap'
          >
            <AlertCircle className='h-4 w-4 lg:h-5 lg:w-5 text-[#FF5E3A] shrink-0' />
            <span className='text-xs lg:text-sm font-medium text-[#FF5E3A]'>
              {itemsCount} {itemsCount === 1 ? 'issue' : 'issues'} pending for
              review
            </span>
          </button>
        )}
      </div>
      <div className='w-full h-px bg-[#E7E7ED]' />
    </div>
  )
}
