'use client'

import Header from '@/components/layout/central-de-aprendizado/header'

interface CentralDinamicLayoutProps {
  children: React.ReactNode
}

export default function CentralDinamicLayout({
  children,
}: CentralDinamicLayoutProps) {
  return (
    <div className="bg-background text-foreground relative flex min-h-dvh flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 bg-linear-to-b from-purple-500/12 via-violet-500/5 to-transparent dark:from-purple-950/45 dark:via-violet-950/20"
      />

      <Header path="" pathText="" />

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  )
}
