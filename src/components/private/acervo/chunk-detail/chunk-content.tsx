'use client'

import { useParams } from 'next/navigation'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import useChunkDetail from '@/hooks/chunks/use-chunk-detail'
import useDashboard from '../../../../hooks/dashboard/use-dashboard'
import ChunkHero from './chunk-hero/chunk-hero'
import ChunkProduction from './chunk-production/chunk-production'

interface ChunkContentProps {
  userId: string
}

export default function ChunkContent({ userId }: ChunkContentProps) {
  const { slug } = useParams<{ slug: string }>()
  const { selectedContext } = useDashboard(userId)

  const contextSlug = selectedContext?.slug || ''
  const contextLanguage = selectedContext?.language.id || ''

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
      <>
        <ChunkHero
          chunkDetail={chunkDetail}
          key={chunkDetail?.slug}
          languageId={contextLanguage}
          userContextSlug={contextSlug}
        />
        <ChunkProduction sentences={chunkDetail?.sentences} />
      </>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-5 sm:space-y-8 sm:px-6 sm:py-6 lg:px-8 lg:py-8 xl:max-w-full">
      {renderContent()}
    </main>
  )
}
