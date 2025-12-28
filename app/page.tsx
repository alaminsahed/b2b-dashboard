'use client'

import { TabNavigation } from './_components/tab-navigation'
import { OverviewHeader } from './_components/overview-header'
import { MetricsGrid } from './_components/metrics-grid'
import { RevenueTrendChart } from './_components/revenue-trend-chart'
import { ItemsToReviewSection } from './_components/items-to-review-section'
import { Loader } from '@/components/loader'
import { useState, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchDashboardData } from '@/services/dashboard'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('analytics')
  const reviewSectionRef = useRef<HTMLDivElement>(null)

  const {
    data: dashboardData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboardData,
  })

  const handleAlertClick = () => {
    if (reviewSectionRef.current) {
      reviewSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }

  if (isLoading) {
    return <Loader message='Loading...' />
  }

  if (isError) {
    return (
      <div className='w-full min-h-screen flex items-center justify-center bg-[#F3F3F8]'>
        <div className='text-center'>
          <p className='text-[#EB5757] text-lg font-semibold mb-2'>
            Failed to load dashboard data
          </p>
          <p className='text-[#5F6073] text-sm'>
            {error instanceof Error ? error.message : 'An error occurred'}
          </p>
        </div>
      </div>
    )
  }

  const metrics = dashboardData?.metrics || []

  const transformedRevenueTrend = dashboardData?.revenueTrend || []

  const transformedItemsToReview = dashboardData?.itemsToReview || {
    lastUpdated: new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    items: [],
  }

  const itemsCount = transformedItemsToReview.items?.length || 0

  return (
    <div className='w-full min-h-screen flex flex-col rounded-tl-2xl rounded-tr-2xl overflow-hidden bg-[#F3F3F8]'>
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <div className='w-full h-px bg-[#E7E7ED]' />

      {activeTab === 'analytics' && (
        <div className='w-full p-3 lg:p-6 xl:p-8 space-y-4 lg:space-y-6'>
          <div className='w-full flex flex-col items-start p-3 lg:p-6 xl:p-8 gap-4 lg:gap-6 xl:gap-8 bg-white border border-[#E7E7ED] rounded-lg'>
            <OverviewHeader
              onAlertClick={handleAlertClick}
              itemsCount={itemsCount}
            />
            <MetricsGrid metrics={metrics} />
            <RevenueTrendChart data={transformedRevenueTrend} />
          </div>

          <ItemsToReviewSection
            ref={reviewSectionRef}
            data={transformedItemsToReview}
            refetchDashboardData={refetch}
          />
        </div>
      )}
    </div>
  )
}
