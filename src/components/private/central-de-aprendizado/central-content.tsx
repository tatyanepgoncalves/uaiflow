'use client'

import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'

import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import useDashboard from '../dashboard/hooks/use-dashboard'
import ChunksCloudPractice from './chunks-cloud-practice'
import CloudEmpty from './state/cloud-empty'
import CloudError from './state/cloud-error'
import CloudLoading from './state/cloud-loading'

interface CentralContentProps {
  userSlug: string
}

export default function CentralContent({ userSlug }: CentralContentProps) {
  const { selectedContext } = useDashboard(userSlug)
  const userContextId = selectedContext?.id ?? ''
  const userContextSlug = selectedContext?.slug ?? ''

  const {
    isErrorChunksCloud,
    isLoadingChunksCloud,
    chunks,
    chunksCloud,
    refetchChunksCloud,
  } = useCloudChunks({ userContextSlug })


  const { completedIds, handleSelect, selectedChunk, shuffledChunks } =
    useWordCloudPractice({ chunks })

  // Estados mutuamente exclusivos, na ordem de prioridade.
  // (Antes, `!chunks` nunca era verdadeiro com array vazio como default,
  // então loading e erro quase nunca apareciam.)
  function renderContent() {
    // Sem slug a query fica desabilitada (isLoading = false) e `chunks` é [].
    // Sem este guard, o estado vazio aparecia antes do contexto carregar e o
    // botão "Gerar chunks" disparava com slug vazio.
    if (!userContextSlug || isLoadingChunksCloud) {
      return <CloudLoading />
    }
    if (isErrorChunksCloud) {
      return <CloudError onRetry={refetchChunksCloud} />
    }
    if (chunks.length === 0) {
      return (
        <CloudEmpty
          onRetry={refetchChunksCloud}
          userContextId={userContextId}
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
    <section className="mx-auto flex min-h-[70dvh] w-full max-w-6xl items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      {renderContent()}
    </section>
  )
}