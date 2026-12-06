'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { UseFormReturn } from 'react-hook-form'
import NavArrow from '@/components/private/central-de-aprendizado/nav-arrow'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
// Ajuste o caminho abaixo conforme a pasta onde estes dois componentes estão.
import ChunkError from '@/components/private/central-de-aprendizado/state/chunk-error'
import ChunkLoading from '@/components/private/central-de-aprendizado/state/chunk-loading'
import { Button } from '@/components/ui/button'
import useCentralAprendizagem from '@/hooks/central-aprendizagem/use-central-aprendizagem'
import { cn } from '@/lib/utils'

export default function ChunkPracticePage() {
  const {
    chunkDetail,
    isErrorChunk,
    isLoadingChunk,
    form,
    correction,
    slugsQueue,
    handleGoNext,
    handleGoPrev,
    handleRetry,
    handleFormSubmit,
    handleNavigate,
    prevSlug,
    hasQueue,
    currentIndex,
    nextSlug,
  } = useCentralAprendizagem()

  if (isLoadingChunk) {
    return <ChunkLoading />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError />
  }

  return (
    <div
      className={cn(
        '2x:max-w-full mx-auto grid min-h-[calc(100dvh-8rem)] w-full max-w-7xl grid-cols-1 items-center gap-4 border px-4 py-6 sm:px-6',
        hasQueue
          ? 'lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:gap-8'
          : 'lg:grid-cols-1'
      )}
    >
      {hasQueue ? (
        <NavArrow
          direction="prev"
          onNavigate={handleNavigate}
          target={prevSlug}
        />
      ) : null}

      <main className="flex w-full max-w-3xl flex-col items-center justify-center space-y-4 2xl:max-w-full">
        {correction ? (
          <div className="animate-fade-in">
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

        {/* Navegação inferior: telas abaixo de lg (onde as setas laterais somem) */}
        {hasQueue ? (
          <nav
            aria-label="Navegar entre chunks"
            className="border-border flex items-center justify-between border-t pt-4 lg:hidden"
          >
            <Button
              className="h-11 gap-1.5 rounded-full"
              disabled={!prevSlug}
              onClick={handleGoPrev}
              variant="outline"
            >
              <ChevronLeft className="size-4" /> Anterior
            </Button>

            <Button
              className="h-11 gap-1.5 rounded-full"
              disabled={!nextSlug}
              onClick={handleGoNext}
              variant="outline"
            >
              Próximo <ChevronRight className="size-4" />
            </Button>
          </nav>
        ) : null}
      </main>

      {hasQueue ? (
        <NavArrow
          direction="next"
          onNavigate={handleNavigate}
          target={nextSlug}
        />
      ) : null}
    </div>
  )
}
