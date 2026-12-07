'use client'

import { useParams } from 'next/navigation'
import ChunkHero from '@/components/private/acervo/chunk-detail/chunk-hero/chunk-hero'
import ChunkProduction from '@/components/private/acervo/chunk-detail/chunk-production/chunk-production'
import ChunkError from '@/components/private/acervo/chunk-detail/estado/chunk-error'
import ChunkLoading from '@/components/private/acervo/chunk-detail/estado/chunk-loading'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'

export default function ChunkDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { chunkDetail, isErrorChunk, isLoadingChunk } = useChunkDetail(slug)

  if (isLoadingChunk) {
    return <ChunkLoading expression={chunkDetail?.expression || ''} />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError expression={chunkDetail?.expression || ''} />
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 p-4 sm:px-6 lg:px-8 lg:py-8 2xl:max-w-full">
      <ChunkHero chunkDetail={chunkDetail} key={chunkDetail.slug} />
      <ChunkProduction sentences={chunkDetail.sentences} />
    </main>
  )
}
