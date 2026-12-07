'use client'

import Header from '@/components/private/central-de-aprendizado/page-dinamic/header'

interface ChunkPracticeLayoutProps {
  children: React.ReactNode
}

export default function ChunkPracticeLayout({
  children,
}: ChunkPracticeLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header path="/contextos" pathText="Voltar aos contextos" />
      <main className="flex-1">{children}</main>
    </div>
  )
}
