'use client'

import useCloudChunks from '@/hooks/chunks/use-cloud-chunks'
import useWordCloudPractice from '@/hooks/chunks/use-word-cloud-practice'
import useDashboard from '../dashboard/hooks/use-dashboard'
import ChunksCloudPractice from './chunks-cloud-practice'
import CloudEmpty from './state/cloud-empty'
import CloudError from './state/cloud-error'
import CloudLoading from './state/cloud-loading'
import CloudNoContext from './state/cloud-no-context'

// import CloudNoContext from './state/cloud-no-context'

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

  console.log('Chunks: ', chunks)

  const { completedIds, handleSelect, selectedChunk, shuffledChunks } =
    useWordCloudPractice({ chunks })

  // Estados mutuamente exclusivos, em ordem de prioridade.
  function renderContent() {
    if (isLoadingUserContexts) {
      return <CloudLoading />
    }
    // Sem contexto, a query fica desabilitada: não adianta esperar.
    if (!userContextSlug) {
      return <CloudNoContext />
    }
    if (isLoadingChunksCloud) {
      return <CloudLoading />
    }

    if (isErrorChunksCloud) {
      return <CloudError onRetry={refetchChunksCloud} />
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
    <section className="mx-auto flex min-h-[70dvh] w-full max-w-6xl items-center justify-center p-4 sm:px-6 lg:px-8">
      {renderContent()}
    </section>
  )
}
