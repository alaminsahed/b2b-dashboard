'use client'

import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface TabNavigationProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'cash-flow', label: 'Cash Flow' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'audits', label: 'Audits' },
  { id: 'documents', label: 'Documents' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'ai-cfo', label: 'AI CFO', icon: '✨' },
]

export function TabNavigation({
  activeTab = 'analytics',
  onTabChange,
}: TabNavigationProps) {
  const router = useRouter()

  const handleBackClick = () => {
    router.back()
  }
  return (
    <div className='w-full flex items-center justify-between px-8 bg-[var(--dime-light-grey)]'>
      <nav className='flex items-center gap-6 text-sm h-14'>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange?.(tab.id)}
              className={`transition-colors h-14 flex items-center cursor-pointer ${
                isActive
                  ? 'text-[var(--dime-title-purple)] font-medium border-b-2 border-[var(--dime-title-purple)]'
                  : 'text-[var(--dime-body-grey)] hover:text-[var(--dime-title-purple)]'
              }`}
            >
              {tab.icon && <span className='text-xs mr-1'>{tab.icon}</span>}
              {tab.label}
            </button>
          )
        })}
      </nav>
      <Button
        variant='ghost'
        size='sm'
        onClick={handleBackClick}
        className='text-[var(--dime-body-grey)] cursor-pointer hover:bg-[var(--dime-title-purple)]/10 hover:text-[var(--dime-title-purple)]'
      >
        <ArrowLeft className='mr-2 h-4 w-4' />
        Back to Dashboard
      </Button>
    </div>
  )
}
