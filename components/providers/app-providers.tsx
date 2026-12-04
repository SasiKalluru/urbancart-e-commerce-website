'use client'

import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { StoreProvider } from './store-provider'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <StoreProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast: '!bg-popover !text-popover-foreground !border-border !rounded-xl !font-sans',
              description: '!text-muted-foreground',
            },
          }}
        />
      </StoreProvider>
    </ThemeProvider>
  )
}
