'use client'

import { useParams } from 'next/navigation'
import ChunkInformation from '@/components/private/acervo/chunk-detail/chunk-hero/chunk-information'
import ChunkProduction from '@/components/private/acervo/chunk-detail/chunk-production/chunk-production'
import ChunkError from '@/components/private/acervo/chunk-detail/estado/chunk-error'
import ChunkLoading from '@/components/private/acervo/chunk-detail/estado/chunk-loading'
import { Separator } from '@/components/ui/separator'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'

export default function ChunkDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { chunkDetail, isLoadingChunk, isErrorChunk } = useChunkDetail(slug)

  if (isLoadingChunk) {
    return <ChunkLoading expression={chunkDetail?.expression || ''} />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError expression={chunkDetail?.expression || ''} />
  }

  return (
    <section className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-6 max-2xl:max-w-7xl">
        <ChunkInformation chunk={chunkDetail} />

        <Separator />

        <ChunkProduction sentences={chunkDetail.sentences} />
      </div>
    </section>
  )
}
