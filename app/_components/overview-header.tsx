'use client'

import { AlertCircle } from 'lucide-react'

interface OverviewHeaderProps {
  onAlertClick?: () => void
  alertCount?: number
}

export function OverviewHeader({
  onAlertClick,
  alertCount = 3,
}: OverviewHeaderProps) {
  return (
    <div className='flex flex-col items-start gap-4 w-full'>
      <div className='flex items-center justify-between w-full'>
        <h1
          className='text-[32px] font-semibold leading-[38px]'
          style={{ color: '#3C2C63' }}
        >
          Overview
        </h1>
        <button
          onClick={onAlertClick}
          className='flex items-center gap-2 rounded-lg border border-[#FF5E3A]/30 bg-[#FF5E3A]/10 px-4 py-2 hover:bg-[#FF5E3A]/20 transition-colors cursor-pointer'
        >
          <AlertCircle className='h-5 w-5' style={{ color: '#FF5E3A' }} />
          <span className='text-sm font-medium' style={{ color: '#FF5E3A' }}>
            {alertCount} issues pending for review
          </span>
        </button>
      </div>
      <div className='w-full h-px bg-[#E7E7ED]' />
    </div>
  )
}

