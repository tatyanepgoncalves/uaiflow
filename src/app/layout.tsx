import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toast'
import { cn } from '@/lib/utils'
import Providers from '@/providers/providers'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f4f5' }, // zinc-100
    { media: '(prefers-color-scheme: dark)', color: '#18181b' }, // zinc-900
  ],
}

export const metadata: Metadata = {
  title: 'UAIFlow',
  description: 'Neurociência & Produção Ativa Multilíngue',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'UAIFlow',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={cn(
          'bg-zinc-100 font-sans text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100',
          plusJakarta.variable
        )}
        suppressHydrationWarning
      >
        <Toaster />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
