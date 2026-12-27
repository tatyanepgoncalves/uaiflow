'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AuthProvider } from '@/context/auth-context'
import { ModalContextProvider } from '@/hooks/contexts/use-modal-context'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="system"
        disableTransitionOnChange
        enableSystem
      >
        <AuthProvider>
          <ModalContextProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </ModalContextProvider>
        </AuthProvider>
      </NextThemesProvider>
    </QueryClientProvider>
  )
}
