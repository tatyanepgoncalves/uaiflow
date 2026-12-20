'use client'

import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'
import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import useDashboard from '../../../hooks/dashboard/use-dashboard'
import ChunksCloudPractice from './chunks-cloud-practice'
import CloudEmpty from './state/cloud-empty'

interface CentralContentProps {
  userSlug: string
}

export default function CentralContent({ userSlug }: CentralContentProps) {
  const { isLoadingUserContexts, selectedContext } = useDashboard(userSlug)
  const userContextSlug = selectedContext?.slug ?? ''
  const languageId = selectedContext?.language.id ?? ''

  const {
    chunks,
    isErrorChunksCloud,
    isLoadingChunksCloud,
    refetchChunksCloud,
  } = useCloudChunks({ userContextSlug })

  const { completedIds, handleSelect, selectedChunk, shuffledChunks } =
    useWordCloudPractice({ chunks })

  function renderContent() {
    if (isLoadingUserContexts) {
      return (
        <LoadingPage text="Carregando seu contexto de estudo selecionado..." />
      )
    }

    if (!userContextSlug) {
      return (
        <ParamsError
          description="Nenhum contexto selecionado"
          heading="Por favor, selecione um contexto ativo para visualizar seus blocos de frases."
        />
      )
    }

    if (isLoadingChunksCloud) {
      return <LoadingPage text="Carregando seus blocos de frases de hoje..." />
    }

    if (isErrorChunksCloud) {
      return (
        <ErrorPage
          heading="Não foi possível carregar seus blocos de frases"
          onRetry={refetchChunksCloud}
          text="Ocorreu um erro ao carregar seus blocos de frases. Por favor, tente novamente."
        />
      )
    }

    if (chunks.length === 0) {
      return (
        <CloudEmpty
          languageId={languageId}
          onRetry={refetchChunksCloud}
          userContextSlug={userContextSlug}
        />
      )
    }

    return (
      <ChunksCloudPractice
        completedIds={completedIds}
        handleSelect={handleSelect}
        selectedChunk={selectedChunk}
        shuffledChunks={shuffledChunks}
      />
    )
  }

  return (
    <div className="mx-auto flex min-h-[65dvh] w-full max-w-6xl items-center justify-center py-2 sm:py-4">
      {renderContent()}
    </div>
  )
}
