import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Sidebar } from '@/components/sidebar'
import { Providers } from '@/providers'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'B2B Dashboard',
  description: 'B2B Dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body className={`font-sans antialiased`}>
        <Providers>
          <div className='flex min-h-screen overflow-x-hidden'>
            <Sidebar />
            <div
              className='flex-1 ml-[240px] pt-4 pr-4 min-h-screen'
              style={{
                background: 'linear-gradient(180deg, #34235E 0%, #06083D 100%)',
              }}
            >
              {children}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
