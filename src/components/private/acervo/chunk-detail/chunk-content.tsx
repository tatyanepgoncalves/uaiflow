'use client'

import { useParams } from 'next/navigation'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'
import ChunkInformation from './chunk-hero/chunk-information'
import ChunkProduction from './chunk-production/chunk-production'

export default function ChunkContent() {
  const { slug } = useParams<{ slug: string }>()

  const { chunkDetail, isErrorChunk, isLoadingChunk, refetchChunk } =
    useChunkDetail(slug)

  function renderContent() {
    if (isLoadingChunk || !chunkDetail) {
      return (
        <LoadingPage
          text={`Carregando detalhes da expressão: ${chunkDetail?.expression}`}
        />
      )
    }

    if (isErrorChunk || !chunkDetail) {
      return (
        <ErrorPage
          onRetry={refetchChunk}
          text={`Error ao carregar detalhes da expressão: ${chunkDetail?.expression}`}
        />
      )
    }

    return (
      <div className="mb-5 space-y-6">
        <ChunkInformation chunk={chunkDetail} />

        <ChunkProduction sentences={chunkDetail?.sentences} />
      </div>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-5 sm:space-y-8 sm:px-6 sm:py-6 lg:px-8 lg:py-8 xl:max-w-full">
      {renderContent()}
    </main>
  )
}
