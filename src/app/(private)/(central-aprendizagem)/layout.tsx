'use client'

import Header from '@/components/private/central-de-aprendizado/page-dinamic/header'

interface CentralDinamicLayoutProps {
  children: React.ReactNode
}

export default function CentralDinamicLayout({
  children,
}: CentralDinamicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header path="" pathText="" />

      <main className="flex-1">{children}</main>
    </div>
  )
}
