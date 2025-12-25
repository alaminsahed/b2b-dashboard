'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Logo } from '@/assests/images/logo'
import {
  LayoutDashboard,
  Rocket,
  CreditCard,
  MessageSquare,
  FileText,
  Wallet,
  Users,
  Inbox,
  TrendingUp,
  Lock,
  Settings,
  User,
} from 'lucide-react'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Launchpad', href: '/', icon: Rocket },
  { name: 'Payments', href: '/payments', icon: CreditCard },
  { name: 'Messages', href: '/messages', icon: MessageSquare },
  { name: 'Docs', href: '/docs', icon: FileText },
  { name: 'Balances', href: '/balances', icon: Wallet },
  { name: 'Clients', href: '/clients', icon: Users },
  { name: 'Inbox', href: '/inbox', icon: Inbox },
  { name: 'Tax Strategies', href: '/tax-strategies', icon: TrendingUp },
]

const bottomNavItems = [
  { name: 'Unlock header', href: '/', icon: Lock },
  { name: 'Launchpad', href: '/', icon: Rocket },
  { name: 'Settings', href: '/', icon: Settings },
  { name: 'User Profile', href: '/', icon: User },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className='fixed left-0 top-0 z-40 h-screen w-[240px] border-r border-sidebar-border bg-[linear-gradient(180deg,#34235E_0%,#06083D_37.5%)]'>
      <div className='flex h-full flex-col'>
        <div className='flex h-16 items-center gap-2 px-6'>
          <Logo />
        </div>

        <nav className='flex-1 space-y-1 px-3 py-4'>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                )}
              >
                <Icon className='h-4 w-4' />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className='border-t border-sidebar-border px-3 py-4 space-y-1'>
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                href={item.href}
                className='flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              >
                <Icon className='h-4 w-4' />
                {item.name}
              </Link>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
