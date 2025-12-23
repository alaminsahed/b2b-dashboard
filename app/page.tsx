'use client'

import { TabNavigation } from './_components/tab-navigation'
import { OverviewHeader } from './_components/overview-header'
import { MetricsGrid } from './_components/metrics-grid'
import { RevenueTrendChart } from './_components/revenue-trend-chart'
import { ItemsToReviewSection } from './_components/items-to-review-section'
import { useState, useRef } from 'react'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('analytics')
  const reviewSectionRef = useRef<HTMLDivElement>(null)

  const handleAlertClick = () => {
    if (reviewSectionRef.current) {
      reviewSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }

  const metrics = [
    {
      label: 'ARR',
      value: '$25,560,000',
      change: 'Up 2.3% this period (+$580,000)',
      trend: 'up' as const,
      color: '#14A877',
    },
    {
      label: 'CASH BALANCE',
      value: '$15,000,670',
      change: 'Down 6.8% this period (-$1,098,330)',
      trend: 'down' as const,
      color: '#EB5757',
    },
    {
      label: 'CASH BURN (6m Avg)',
      value: '$1,100,453',
      change: 'Up 12.2% this period',
      trend: 'up' as const,
      color: '#14A877',
      subtitle: '15-month runway',
    },
    {
      label: 'OPEN AR',
      value: '$15,000,670',
      change: 'Down 5.2% this period',
      trend: 'down' as const,
      color: '#EB5757',
      subtitle: '$150,000 overdue',
    },
  ]

  return (
    <div
      className='w-full min-h-screen flex flex-col rounded-tl-2xl rounded-tr-2xl overflow-hidden'
      style={{
        background: '#F3F3F8',
      }}
    >
      {/* Tab Navigation */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <div className='w-full h-px' style={{ background: '#E7E7ED' }} />

      {/* Content */}
      <div className='w-full p-8 space-y-6'>
        {/* Overview Card */}
        <div className='w-full flex flex-col items-start p-8 gap-8 bg-white border border-[#E7E7ED] rounded-lg'>
          <OverviewHeader onAlertClick={handleAlertClick} />
          <MetricsGrid metrics={metrics} />
          <RevenueTrendChart />
        </div>

        {/* Items to Review Section */}
        <ItemsToReviewSection ref={reviewSectionRef} />
      </div>
    </div>
  )
}
