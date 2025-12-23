'use client'

import { Sidebar } from '@/components/sidebar'
import { TabNavigation } from '@/components/tab-navigation'
import { Button } from '@/components/ui/button'
import { AlertCircle, Bookmark, ChevronDown } from 'lucide-react'
import { ArrowUpIcon } from 'lucide-react'
import { useState, useRef } from 'react'

export default function DashboardPage() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHighlighted, setIsHighlighted] = useState(false)
  const [activeTab, setActiveTab] = useState('analytics')
  const collapseRef = useRef<HTMLDivElement>(null)

  const handleAlertClick = () => {
    setIsCollapsed(false)
    setIsHighlighted(true)
    setTimeout(() => {
      collapseRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 100)
    setTimeout(() => {
      setIsHighlighted(false)
    }, 3000)
  }

  return (
    <div className='flex min-h-screen overflow-x-hidden'>
      <Sidebar />

      <div
        className='flex-1 ml-[240px] pt-4 pr-4'
        style={{
          background: 'linear-gradient(180deg, #34235E 0%, #06083D 100%)',
        }}
      >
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
            <div className='w-full flex flex-col items-start p-8 gap-8 bg-white border border-[#E7E7ED] rounded-lg'>
              <div className='flex flex-col items-start gap-4 w-full'>
                <div className='flex items-center justify-between w-full'>
                  <h1
                    className='text-[32px] font-semibold leading-[38px] underline decoration-2 underline-offset-8 decoration-[#E7E7ED]'
                    style={{ color: '#3C2C63' }}
                  >
                    Overview
                  </h1>
                  <button
                    onClick={handleAlertClick}
                    className='flex items-center gap-2 rounded-lg border border-[#FF5E3A]/30 bg-[#FF5E3A]/10 px-4 py-2 hover:bg-[#FF5E3A]/20 transition-colors cursor-pointer'
                  >
                    <AlertCircle
                      className='h-5 w-5'
                      style={{ color: '#FF5E3A' }}
                    />
                    <span
                      className='text-sm font-medium'
                      style={{ color: '#FF5E3A' }}
                    >
                      3 issues pending for review
                    </span>
                  </button>
                </div>

                <div className='w-full h-px bg-[#E7E7ED]' />
              </div>

              <div className='flex flex-row items-start p-8 gap-16 w-full bg-white border border-[#615591] rounded-lg'>
                {/* ARR */}
                <div className='flex flex-col items-start gap-1 flex-1'>
                  <span
                    className='text-sm leading-[175%]'
                    style={{
                      color: '#1D1D1D',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    ARR
                  </span>
                  <div className='flex flex-col items-start gap-0'>
                    <h3
                      className='text-[32px] font-semibold leading-[38px]'
                      style={{ color: '#3C2C63' }}
                    >
                      $25,560,000
                    </h3>
                    <div className='flex items-center gap-1'>
                      <ArrowUpIcon
                        className='h-4 w-4'
                        style={{ color: '#30BF8F' }}
                      />
                      <span
                        className='text-base font-bold leading-[175%]'
                        style={{ color: '#14A877' }}
                      >
                        Up 2.3% this period (+$580,000)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cash Balance */}
                <div className='flex flex-col items-start gap-1 flex-1'>
                  <span
                    className='text-sm leading-[175%]'
                    style={{
                      color: '#1D1D1D',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    CASH BALANCE
                  </span>
                  <div className='flex flex-col items-start gap-0'>
                    <h3
                      className='text-[32px] font-semibold leading-[38px]'
                      style={{ color: '#3C2C63' }}
                    >
                      $15,000,670
                    </h3>
                    <div className='flex items-center gap-1'>
                      <ArrowUpIcon
                        className='h-4 w-4 rotate-180'
                        style={{ color: '#EB5757' }}
                      />
                      <span
                        className='text-base font-bold leading-[175%]'
                        style={{ color: '#EB5757' }}
                      >
                        Down 6.8% this period (-$1,098,330)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cash Burn */}
                <div className='flex flex-col items-start gap-1 flex-1'>
                  <span
                    className='text-sm leading-[175%]'
                    style={{
                      color: '#1D1D1D',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    CASH BURN (6m Avg)
                  </span>
                  <div className='flex flex-col items-start gap-0'>
                    <h3
                      className='text-[32px] font-semibold leading-[38px]'
                      style={{ color: '#3C2C63' }}
                    >
                      $1,100,453
                    </h3>
                    <div className='flex flex-col gap-0'>
                      <div className='flex items-center gap-1'>
                        <ArrowUpIcon
                          className='h-4 w-4'
                          style={{ color: '#30BF8F' }}
                        />
                        <span
                          className='text-base font-bold leading-[175%]'
                          style={{ color: '#14A877' }}
                        >
                          Up 12.2% this period
                        </span>
                      </div>
                      <span
                        className='text-sm leading-[175%]'
                        style={{
                          color: '#5F6073',
                          fontFamily: 'SF Compact Display',
                        }}
                      >
                        15-month runway
                      </span>
                    </div>
                  </div>
                </div>

                {/* Open AR */}
                <div className='flex flex-col items-start gap-1 flex-1'>
                  <span
                    className='text-sm leading-[175%]'
                    style={{
                      color: '#1D1D1D',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    OPEN AR
                  </span>
                  <div className='flex flex-col items-start gap-0'>
                    <h3
                      className='text-[32px] font-semibold leading-[38px]'
                      style={{ color: '#3C2C63' }}
                    >
                      $15,000,670
                    </h3>
                    <div className='flex flex-col gap-0'>
                      <div className='flex items-center gap-1'>
                        <ArrowUpIcon
                          className='h-4 w-4 rotate-180'
                          style={{ color: '#EB5757' }}
                        />
                        <span
                          className='text-base font-bold leading-[175%]'
                          style={{ color: '#EB5757' }}
                        >
                          Down 5.2% this period
                        </span>
                      </div>
                      <span
                        className='text-sm leading-[175%]'
                        style={{
                          color: '#5F6073',
                          fontFamily: 'SF Compact Display',
                        }}
                      >
                        $150,000 overdue
                      </span>
                    </div>
                  </div>
                </div>
              </div>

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
                      <div
                        className='w-8 h-0.5'
                        style={{ background: '#7940F3' }}
                      />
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

                {/* Chart placeholder - simplified version */}
                <div className='w-full h-[412px] relative'>
                  {/* Y-axis labels */}
                  <div
                    className='absolute left-0 top-0 bottom-8 flex flex-col justify-between text-sm'
                    style={{
                      color: '#9797A4',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    <span>$500K</span>
                    <span>$400K</span>
                    <span>$300K</span>
                    <span>$200K</span>
                    <span>$100K</span>
                    <span>$0</span>
                  </div>

                  {/* Chart area with gradient */}
                  <div className='absolute left-12 right-0 top-0 bottom-8'>
                    <svg className='w-full h-full' preserveAspectRatio='none'>
                      <defs>
                        <linearGradient
                          id='chartGradient'
                          x1='0%'
                          y1='0%'
                          x2='0%'
                          y2='100%'
                        >
                          <stop
                            offset='0%'
                            stopColor='#4C00EE'
                            stopOpacity='0.46'
                          />
                          <stop
                            offset='100%'
                            stopColor='#4C00EE'
                            stopOpacity='0'
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d='M 0 80 L 252 100 L 504 140 L 756 60 L 1008 100 L 1260 80 L 1512 60'
                        fill='url(#chartGradient)'
                        stroke='#7940F3'
                        strokeWidth='2'
                      />
                    </svg>
                  </div>

                  {/* X-axis labels */}
                  <div
                    className='absolute left-12 right-0 bottom-0 flex justify-between text-xs'
                    style={{ color: '#615591', fontFamily: 'SF Compact Text' }}
                  >
                    <span>January 2025</span>
                    <span>February 2025</span>
                    <span>March 2025</span>
                    <span>April 2025</span>
                    <span>May 2025</span>
                    <span>June 2025</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Items to Review Section - Outside the overview card */}
            <div className='w-full flex flex-col items-start p-8 gap-6 bg-white border border-[#E7E7ED] rounded-lg'>
              {/* Header row with title, last update, and saved items button */}
              <div className='flex items-start justify-between w-full'>
                <div className='flex flex-col gap-1'>
                  <h2
                    className='text-2xl font-medium leading-[29px]'
                    style={{ color: '#3C2C63' }}
                  >
                    Items to Review
                  </h2>
                  <p
                    className='text-sm leading-[175%]'
                    style={{
                      color: '#5F6073',
                      fontFamily: 'SF Compact Display',
                    }}
                  >
                    Last updated on August 1, 2025
                  </p>
                </div>
                <Button
                  variant='outline'
                  size='sm'
                  className='border-[#E7E7ED] text-[#5F6073] hover:bg-[#3C2C63]/10 bg-transparent'
                >
                  <Bookmark className='mr-2 h-4 w-4' />
                  Saved Items to Review Later
                </Button>
              </div>

              {/* Divider line */}
              <div className='w-full h-px' style={{ background: '#E7E7ED' }} />

              {/* "While you were away" text */}
              <p
                className='text-sm leading-[175%]'
                style={{ color: '#5F6073', fontFamily: 'SF Compact Display' }}
              >
                While you were away, we found 3 items for you to review:
              </p>

              <div
                ref={collapseRef}
                className='w-full flex flex-col items-start p-6 gap-4 rounded-lg transition-all duration-300'
                style={{
                  background: '#F8F8FB',
                  border: isHighlighted
                    ? '2px solid #7940F3'
                    : '1px solid transparent',
                }}
              >
                {/* Card title with collapse button */}
                <div className='flex items-center justify-between w-full'>
                  <h3
                    className='text-base font-semibold leading-[175%]'
                    style={{ color: '#3C2C63' }}
                  >
                    There is $30,000 in past due AR
                  </h3>
                  <Button
                    variant='ghost'
                    size='sm'
                    className='text-[#5F6073] hover:bg-white/50'
                    onClick={() => setIsCollapsed(!isCollapsed)}
                  >
                    <ChevronDown
                      className={`h-4 w-4 mr-2 transition-transform ${isCollapsed ? 'rotate-180' : ''}`}
                    />
                    {isCollapsed ? 'Expand' : 'Collapse'}
                  </Button>
                </div>

                {!isCollapsed && (
                  <div className='w-full flex flex-col gap-3'>
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className='w-full flex flex-col items-start p-6 gap-4 rounded-lg'
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #C1C1CE',
                        }}
                      >
                        <div className='flex flex-col gap-2 w-full'>
                          <p
                            className='text-sm leading-[175%]'
                            style={{
                              color: '#3C2C63',
                              fontFamily: 'SF Compact Display',
                            }}
                          >
                            <span className='font-semibold'>John Haughn's</span>{' '}
                            account is now{' '}
                            <span className='font-semibold'>
                              61 days past due
                            </span>{' '}
                            in the amount of{' '}
                            <span className='font-semibold'>$30,000</span>.
                          </p>
                          <p
                            className='text-sm leading-[175%]'
                            style={{
                              color: '#5F6073',
                              fontFamily: 'SF Compact Display',
                            }}
                          >
                            Total <span className='font-semibold'>Open AR</span>{' '}
                            on the account is{' '}
                            <span className='font-semibold'>$50,000</span>.
                          </p>
                        </div>

                        <div className='w-full flex flex-col gap-3'>
                          <p
                            className='text-sm font-medium leading-[175%]'
                            style={{ color: '#3C2C63' }}
                          >
                            What would you like to do?
                          </p>

                          {/* Radio options */}
                          <div className='flex flex-col gap-2'>
                            <label className='flex items-center gap-2 cursor-pointer'>
                              <input
                                type='radio'
                                name={`action-${i}`}
                                defaultChecked
                                className='w-4 h-4 accent-[#7940F3]'
                              />
                              <span
                                className='text-sm leading-[175%]'
                                style={{
                                  color: '#3C2C63',
                                  fontFamily: 'SF Compact Display',
                                }}
                              >
                                Send internal Slack alert for follow-up to:{' '}
                                <select
                                  className='text-sm border-none bg-transparent underline'
                                  style={{ color: '#5F6073' }}
                                >
                                  <option>Select recipient</option>
                                </select>
                              </span>
                            </label>

                            <label className='flex items-center gap-2 cursor-pointer'>
                              <input
                                type='radio'
                                name={`action-${i}`}
                                className='w-4 h-4 accent-[#7940F3]'
                              />
                              <span
                                className='text-sm leading-[175%]'
                                style={{
                                  color: '#3C2C63',
                                  fontFamily: 'SF Compact Display',
                                }}
                              >
                                Draft email to customer reminding them of the
                                open invoice
                              </span>
                            </label>
                          </div>

                          {/* Action buttons */}
                          <div className='flex items-center gap-3 w-full'>
                            <Button className='flex-1 bg-transparent hover:bg-[#7940F3]/10 text-[#7940F3] border border-[#7940F3]'>
                              ✓ Confirm Action
                            </Button>
                            <Button
                              variant='outline'
                              className='flex-1 border border-[#C1C1CE] text-[#5F6073] hover:bg-[#F8F8FB] bg-transparent'
                            >
                              <Bookmark className='mr-2 h-4 w-4' />
                              Remind Me Later
                            </Button>
                            <Button
                              variant='outline'
                              className='flex-1 text-[#EB5757] hover:bg-[#EB5757]/10 border border-[#EB5757] bg-transparent'
                            >
                              ✕ Dismiss and Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Collapsible sections */}
              <div className='w-full flex flex-col gap-3'>
                <div className='w-full border border-[#E7E7ED] rounded-lg'>
                  <button className='flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#F8F8FB] transition-colors'>
                    <span
                      className='text-sm font-medium leading-[175%]'
                      style={{ color: '#3C2C63' }}
                    >
                      Transaction from 3 new vendors
                    </span>
                    <ChevronDown
                      className='h-4 w-4'
                      style={{ color: '#5F6073' }}
                    />
                  </button>
                </div>

                <div className='w-full border border-[#E7E7ED] rounded-lg'>
                  <button className='flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#F8F8FB] transition-colors'>
                    <span
                      className='text-sm font-medium leading-[175%]'
                      style={{ color: '#3C2C63' }}
                    >
                      Review 2 misclassifications
                    </span>
                    <ChevronDown
                      className='h-4 w-4'
                      style={{ color: '#5F6073' }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
