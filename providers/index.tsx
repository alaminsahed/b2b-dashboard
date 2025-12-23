'use client'

import { QueryProvider } from './query-provider'

/**
 * Main Providers component that wraps all app providers
 * Add new providers here as needed (ThemeProvider, AuthProvider, etc.)
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      {/* Add more providers here as needed */}
      {/* Example: */}
      {/* <ThemeProvider> */}
      {/*   <AuthProvider> */}
      {children}
      {/*   </AuthProvider> */}
      {/* </ThemeProvider> */}
    </QueryProvider>
  )
}

