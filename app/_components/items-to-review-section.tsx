'use client'

import { Button } from '@/components/ui/button'
import { Bookmark, ChevronDown } from 'lucide-react'
import { useState, forwardRef } from 'react'

interface ItemDetail {
  customerName: string
  daysOverdue: number
  pastDueAmount: number
  totalOpenAR: number
}

interface ReviewItem {
  id: number
  category: string
  title: string
  details: ItemDetail[]
}

interface ItemsToReviewData {
  lastUpdated: string
  items: ReviewItem[]
}

interface ItemsToReviewSectionProps {
  data: ItemsToReviewData
}

export const ItemsToReviewSection = forwardRef<
  HTMLDivElement,
  ItemsToReviewSectionProps
>(({ data }, ref) => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHighlighted, setIsHighlighted] = useState(false)

  return (
    <div className='w-full flex flex-col items-start p-8 gap-6 bg-white border border-[#E7E7ED] rounded-lg'>
      {/* Header */}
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
            Last updated on {data.lastUpdated}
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

      {/* Divider */}
      <div className='w-full h-px' style={{ background: '#E7E7ED' }} />

      {/* Description */}
      {data.items.length === 0 ? (
        <p
          className='text-sm leading-[175%]'
          style={{ color: '#5F6073', fontFamily: 'SF Compact Display' }}
        >
          No pending issues.
        </p>
      ) : (
        <p
          className='text-sm leading-[175%]'
          style={{ color: '#5F6073', fontFamily: 'SF Compact Display' }}
        >
          While you were away, we found {data.items.length} items for you to
          review:
        </p>
      )}

      {/* Main Review Card - Past Due AR */}
      {data.items.filter((item) => item.category === 'pastDueAR').length > 0 &&
        data.items
          .filter((item) => item.category === 'pastDueAR')
          .map((item) => (
            <div
              key={item.id}
              ref={ref}
              className='w-full flex flex-col items-start p-6 gap-4 rounded-lg transition-all duration-300'
              style={{
                background: '#F8F8FB',
                border: isHighlighted
                  ? '2px solid #7940F3'
                  : '1px solid transparent',
              }}
            >
              <div className='flex items-center justify-between w-full'>
                <h3
                  className='text-base font-semibold leading-[175%]'
                  style={{ color: '#3C2C63' }}
                >
                  {item.title}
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
                  {item.details.map((detail, idx) => (
                    <div
                      key={idx}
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
                          <span className='font-semibold'>
                            {detail.customerName}'s
                          </span>{' '}
                          account is now{' '}
                          <span className='font-semibold'>
                            {detail.daysOverdue} days past due
                          </span>{' '}
                          in the amount of{' '}
                          <span className='font-semibold'>
                            ${detail.pastDueAmount.toLocaleString()}
                          </span>
                          .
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
                          <span className='font-semibold'>
                            ${detail.totalOpenAR.toLocaleString()}
                          </span>
                          .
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
                              name={`action-${item.id}-${idx}`}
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
                              name={`action-${item.id}-${idx}`}
                              className='w-4 h-4 accent-[#7940F3]'
                            />
                            <span
                              className='text-sm leading-[175%]'
                              style={{
                                color: '#3C2C63',
                                fontFamily: 'SF Compact Display',
                              }}
                            >
                              Draft email to customer reminding them of the open
                              invoice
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
          ))}

      {/* Collapsible sections - Other items */}
      {data.items.filter((item) => item.category !== 'pastDueAR').length >
        0 && (
        <div className='w-full flex flex-col gap-3'>
          {data.items
            .filter((item) => item.category !== 'pastDueAR')
            .map((item) => (
              <div
                key={item.id}
                className='w-full border border-[#E7E7ED] rounded-lg'
              >
                <button className='flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#F8F8FB] transition-colors'>
                  <span
                    className='text-sm font-medium leading-[175%]'
                    style={{ color: '#3C2C63' }}
                  >
                    {item.title}
                  </span>
                  <ChevronDown
                    className='h-4 w-4'
                    style={{ color: '#5F6073' }}
                  />
                </button>
              </div>
            ))}
        </div>
      )}
    </div>
  )
})

ItemsToReviewSection.displayName = 'ItemsToReviewSection'
