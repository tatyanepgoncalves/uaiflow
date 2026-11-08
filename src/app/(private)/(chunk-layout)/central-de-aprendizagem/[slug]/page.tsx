// app/aprendizagem/[slug]/page.tsx
'use client'

import { useParams } from 'next/navigation'
import type { UseFormReturn } from 'react-hook-form'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
import ChunkError from '@/components/private/central-de-aprendizado/state/chunk-error'
import ChunkLoading from '@/components/private/central-de-aprendizado/state/chunk-loading'
import useChunkPractice from '@/hooks/sentences/use-chunk-practice'

export default function ChunkPractice() {
  const { slug } = useParams<{ slug: string }>()

  const {
    activeCorrection,
    chunkDetail,
    form,
    isErrorChunk,
    isLoadingChunk,
    isLoadingCorrection,
    handleFormSubmit,
  } = useChunkPractice({ slug })

  if (isLoadingChunk) {
    return <ChunkLoading />
  }

  if (isErrorChunk || !chunkDetail) {
    return <ChunkError />
  }

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 border px-4 py-8 sm:px-6">
      {/* DETALHES DO CHUNK */}
      <ChunkDetail chunkDetail={chunkDetail} />

      {/* FORMULÁRIO DE CRIAÇÃO DE FRASE */}
      <FormCreateSentence
        chunkDetail={chunkDetail}
        form={form as unknown as UseFormReturn<{ userInput: string }>}
        handleFormSubmit={handleFormSubmit}
      />

      {/* CARD DE RESULTADO / CORREÇÃO BUSCADA PELO HOOK */}
      {isLoadingCorrection || activeCorrection ? (
        <SentenceCorrection
          correction={activeCorrection}
          isLoadingCorrection={isLoadingCorrection}
        />
      ) : null}
    </main>
  )
}
