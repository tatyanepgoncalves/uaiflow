'use client'

import type { UseFormReturn } from 'react-hook-form'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import useCentralAprendizagem from '@/hooks/central-aprendizagem/use-central-aprendizagem'
import { cn } from '@/lib/utils'
import NavArrow from '../central-de-aprendizado/nav-arrow'
import ChunkDetail from './chunk-detail'
import FormCreateSentence from './form-create-sentence'
import SentenceCorrection from './sentence-correction'

export default function ChunkPracticeContent() {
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

  const handleRetryLoad = () => {
    handleNavigate(prevSlug || nextSlug || '')
  }

  const renderContent = () => {
    if (isLoadingChunk) {
      return <LoadingPage text="Carregando chunk para prática..." />
    }

    if (isErrorChunk || !chunkDetail) {
      return (
        <ErrorPage
          heading="Falha ao carregar o chunk"
          onRetry={handleRetryLoad}
          text="Não foi possível carregar o chunk. Tente novamente."
        />
      )
    }

    if (chunkDetail) {
      return (
        <section
          className={cn(
            'mx-auto grid w-full max-w-6xl flex-1 items-start gap-4 px-4 py-6 sm:px-6 sm:py-8 md:px-8 xl:max-w-full',
            hasQueue
              ? 'lg:grid-cols-[3rem_minmax(0,1fr)_3rem] lg:items-center lg:gap-6'
              : 'grid-cols-1'
          )}
        >
          {hasQueue ? (
            <div className="hidden lg:flex lg:justify-center">
              <NavArrow
                direction="prev"
                onNavigate={handleNavigate}
                target={prevSlug}
              />
            </div>
          ) : null}

          <div className="mx-auto w-full max-w-3xl space-y-6">
            {correction ? (
              <SentenceCorrection
                correction={correction}
                isLoadingCorrection={false}
                onRetry={handleRetry}
              />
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
          </div>

          {hasQueue ? (
            <div className="hidden lg:flex lg:justify-center">
              <NavArrow
                direction="next"
                onNavigate={handleNavigate}
                target={nextSlug}
              />
            </div>
          ) : null}
        </section>
      )
    }
  }

  return <>{renderContent()}</>
}
