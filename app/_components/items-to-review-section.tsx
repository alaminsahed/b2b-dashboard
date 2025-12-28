'use client'

import { Button } from '@/components/ui/button'
import { SelectOptions } from '@/components/ui/select-options'
import { Bookmark, ChevronDown, Check, X } from 'lucide-react'
import { useState, forwardRef } from 'react'
import { toast } from 'sonner'
import type { ItemsToReviewData } from '@/lib/types/dashboard'

interface ItemsToReviewSectionProps {
  data: ItemsToReviewData
  refetchDashboardData: () => void
}

export const ItemsToReviewSection = forwardRef<
  HTMLDivElement,
  ItemsToReviewSectionProps
>(({ data, refetchDashboardData }, ref) => {
  const [collapsedItems, setCollapsedItems] = useState<Set<number>>(new Set())

  const recipients = [
    { label: 'Finance Team', value: 'finance-team' },
    { label: 'Sales Team', value: 'sales-team' },
    { label: 'Customer Success', value: 'customer-success' },
    { label: 'Operations', value: 'operations' },
  ]

  const toggleCollapse = (itemId: number) => {
    setCollapsedItems((prev) => {
      const next = new Set(prev)
      if (next.has(itemId)) {
        next.delete(itemId)
      } else {
        next.add(itemId)
      }
      return next
    })
  }

  const handleConfirmAction = () => {
    // call the status change api
    toast.success('Action confirmed', {
      description:
        'The action has been confirmed and the data has been updated.',
    })
    refetchDashboardData()
  }

  return (
    <div className='w-full flex flex-col items-start p-4 lg:p-6 xl:p-8 gap-4 lg:gap-6 bg-white border border-[#E7E7ED] rounded-lg'>
      <div className='flex items-start justify-between w-full gap-4'>
        <div className='flex flex-col gap-1'>
          <h2 className='text-xl lg:text-2xl font-medium leading-tight lg:leading-[29px] text-[#3C2C63]'>
            Items to Review
          </h2>
          <p className='text-xs lg:text-sm leading-[175%] text-[#5F6073] font-[var(--font-compact)]'>
            Last updated on {data.lastUpdated}
          </p>
        </div>
        <Button
          variant='outline'
          size='sm'
          className='border-[#E7E7ED] text-[#5F6073] hover:bg-[#3C2C63]/10 bg-transparent hover:text-[#3C2C63] cursor-pointer whitespace-nowrap shrink-0'
        >
          <Bookmark className='mr-2 h-3 w-3 lg:h-4 lg:w-4' />
          <span className='inline'>Saved Items to Review Later</span>
        </Button>
      </div>

      <div className='w-full h-px bg-[#E7E7ED]' />

      {data.items.length === 0 ? (
        <p className='text-sm leading-[175%] text-[#5F6073] font-[var(--font-compact)]'>
          No pending issues.
        </p>
      ) : (
        <p className='text-sm leading-[175%] text-[#5F6073] font-[var(--font-compact)] font-[700]'>
          While you were away, we found {data.items.length} items for you to
          review:
        </p>
      )}

      <div className='w-full flex flex-col gap-3'>
        {data.items.map((item, index) => {
          const hasDetails = item.details && item.details.length > 0
          const isCollapsed = collapsedItems.has(item.id)
          const isFirstItemWithDetails =
            hasDetails &&
            index ===
              data.items.findIndex((i) => i.details && i.details.length > 0)

          return (
            <div
              key={item.id}
              ref={isFirstItemWithDetails ? ref : undefined}
              className={`w-full flex flex-col items-start p-6 gap-4 rounded-lg transition-all duration-300 bg-[#F8F8FB] ${
                !isCollapsed
                  ? 'border-2 border-[#7940F3]'
                  : 'border border-transparent'
              }`}
            >
              <div className='flex items-center justify-between w-full'>
                <h3 className='text-base font-semibold leading-[175%] text-[#3C2C63]'>
                  {item.title}
                </h3>
                <Button
                  variant='ghost'
                  size='sm'
                  className='text-[#5F6073] hover:bg-white/50 hover:text-[#3C2C63] cursor-pointer'
                  onClick={() => toggleCollapse(item.id)}
                >
                  <ChevronDown
                    className={`h-4 w-4 mr-2 transition-transform ${isCollapsed ? '' : 'rotate-180'}`}
                  />
                  {isCollapsed ? 'Expand' : 'Collapse'}
                </Button>
              </div>

              {!isCollapsed && hasDetails && (
                <div className='w-full flex flex-col gap-3'>
                  {item.details.map((detail, idx) => (
                    <div
                      key={idx}
                      className='w-full flex flex-col items-start p-6 gap-4 rounded-lg bg-white border border-[#C1C1CE]'
                    >
                      <div className='flex flex-col gap-2 w-full'>
                        <p className='text-sm leading-[175%] text-[#3C2C63] font-[var(--font-compact)]'>
                          <span className='font-semibold'>
                            {detail.customerName}&apos;s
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
                        <p className='text-sm leading-[175%] text-[#5F6073] font-[var(--font-compact)]'>
                          Total <span className='font-semibold'>Open AR</span>{' '}
                          on the account is{' '}
                          <span className='font-semibold'>
                            ${detail.totalOpenAR.toLocaleString()}
                          </span>
                          .
                        </p>
                      </div>

                      <div className='w-full flex flex-col gap-3'>
                        <p className='text-sm font-medium leading-[175%] text-[#3C2C63]'>
                          What would you like to do?
                        </p>

                        <div className='flex flex-col gap-2'>
                          <label className='flex items-center gap-2 cursor-pointer'>
                            <input
                              type='radio'
                              name={`action-${item.id}-${idx}`}
                              defaultChecked
                              className='w-4 h-4 accent-[#7940F3]'
                            />
                            <span className='text-sm leading-[175%] text-[#3C2C63] font-[var(--font-compact)]'>
                              Send internal Slack alert for follow-up to:{' '}
                              <SelectOptions
                                placeholder='Select recipient'
                                options={recipients}
                              />
                            </span>
                          </label>

                          <label className='flex items-center gap-2 cursor-pointer'>
                            <input
                              type='radio'
                              name={`action-${item.id}-${idx}`}
                              className='w-4 h-4 accent-[#7940F3]'
                            />
                            <span className='text-sm leading-[175%] text-[#3C2C63] font-[var(--font-compact)]'>
                              Draft email to customer reminding them of the open
                              invoice
                            </span>
                          </label>
                        </div>

                        <div className='flex flex-col lg:flex-row items-stretch gap-2 lg:gap-3 w-full'>
                          <Button
                            className='flex-1 bg-transparent hover:bg-[#7940F3]/10 text-[#7940F3] border border-[#7940F3] cursor-pointer text-xs lg:text-sm'
                            onClick={handleConfirmAction}
                          >
                            <Check className='mr-2 h-3 w-3 lg:h-4 lg:w-4' />
                            Confirm Action
                          </Button>
                          <Button
                            variant='outline'
                            className='flex-1 bg-transparent hover:bg-[#F8F8FB] text-[#5F6073] text-[#5F6073] border border-[#C1C1CE] cursor-pointer hover:text-[#5F6073] text-xs lg:text-sm'
                          >
                            <Bookmark className='mr-2 h-3 w-3 lg:h-4 lg:w-4' />
                            Remind Me Later
                          </Button>
                          <Button
                            variant='outline'
                            className='flex-1 bg-transparent hover:bg-[#EB5757]/10 text-[#EB5757] border border-[#EB5757] cursor-pointer hover:text-[#EB5757] text-xs lg:text-sm'
                          >
                            <X className='mr-2 h-3 w-3 lg:h-4 lg:w-4' />
                            Dismiss and Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
})
