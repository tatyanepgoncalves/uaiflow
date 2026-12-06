'use client'

import type { UseFormReturn } from 'react-hook-form'
import NavArrow from '@/components/private/central-de-aprendizado/nav-arrow'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
import ChunkError from '@/components/private/central-de-aprendizado/state/chunk-error'
import ChunkLoading from '@/components/private/central-de-aprendizado/state/chunk-loading'
import useCentralAprendizagem from '@/hooks/central-aprendizagem/use-central-aprendizagem'
import { cn } from '@/lib/utils'

export default function ChunkPracticePage() {
  const {
    hasQueue,
    handleNavigate,
    prevSlug,
    nextSlug,
    correction,
    handleRetry,
    handleFormSubmit,
    form,
    chunkDetail,

    isLoadingChunk,
    isErrorChunk,
  } = useCentralAprendizagem()

  if (isLoadingChunk) {
    return <ChunkLoading />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError />
  }

  return (
    <section
      className={cn(
        'grid p-4 sm:px-6 md:px-8',
        hasQueue
          ? 'lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:gap-8'
          : 'grid-cols-1'
      )}
    >
      {hasQueue ? (
        <NavArrow
          direction="prev"
          onNavigate={handleNavigate}
          target={prevSlug}
        />
      ) : null}

      <main className="w-full max-w-3xl justify-self-center">
        {correction ? (
          <div>
            <SentenceCorrection
              correction={correction}
              isLoadingCorrection={false}
              onRetry={handleRetry}
            />
          </div>
        ) : (
          <>
            <ChunkDetail chunkDetail={chunkDetail} />
            <FormCreateSentence
              chunkDetail={chunkDetail}
              form={form as unknown as UseFormReturn<{ userInput: string }>}
              handleFormSubmit={handleFormSubmit}
            />
          </>
        )}
      </main>

      {hasQueue ? (
        <NavArrow
          direction="next"
          onNavigate={handleNavigate}
          target={nextSlug}
        />
      ) : null}
    </section>
  )
}
