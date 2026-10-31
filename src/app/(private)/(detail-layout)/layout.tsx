'use client'

import { useParams } from 'next/navigation'
import HeaderChunkDetail from '@/components/layout/private/header/header-chunk-detail'

interface DetailLayoutProps {
  children: React.ReactNode
}

export default function DetailLayout({ children }: DetailLayoutProps) {
  const { slug } = useParams<{ slug: string }>()

  return (
    <div className="flex min-h-screen flex-col">
      <HeaderChunkDetail slug={slug} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
