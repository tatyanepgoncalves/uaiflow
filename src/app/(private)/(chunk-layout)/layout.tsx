'use client'

import { useParams } from 'next/navigation'
import HeaderChunkPractice from '@/components/layout/private/header/header-chunk-pratice'

interface ChunkPracticeLayoutProps {
  children: React.ReactNode
}

export default function ChunkPracticeLayout({
  children,
}: ChunkPracticeLayoutProps) {
  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderChunkPractice slug={slug} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
