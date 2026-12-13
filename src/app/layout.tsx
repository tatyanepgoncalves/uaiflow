import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import Providers from '@/providers/providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'UAIFlow',
  description: 'Neurociência & Produção Ativa Multilíngue',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      className={cn('font-sans', inter.variable)}
      lang="pt-BR"
      suppressHydrationWarning
    >
      <body
        className={cn('bg-zinc-100 font-sans dark:bg-zinc-900', inter.variable)}
        suppressHydrationWarning
      >
        <Toaster />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
