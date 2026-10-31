import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import Providers from '@/providers/providers'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  description: 'UAIFlow',
  title: 'Neurociência & Produção Ativa Multilíngue',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={cn(
          'min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground',
          inter.variable,
          fraunces.variable
        )}
        suppressHydrationWarning
      >
        <Toaster  />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
