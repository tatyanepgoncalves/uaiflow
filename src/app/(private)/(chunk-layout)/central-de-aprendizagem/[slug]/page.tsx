'use client'

import { useParams } from 'next/navigation'
import SentenceCorrection from '@/components/private/central-de-aprendizado/page-dinamic/sentence-correction'
import ChunkError from '@/components/private/central-de-aprendizado/state/chunk-error'
import ChunkLoading from '@/components/private/central-de-aprendizado/state/chunk-loading'
import useChunkPractice from '@/hooks/sentences/use-chunk-practice'
import FormCreateSentence from '@/components/private/central-de-aprendizado/page-dinamic/form-create-sentence'
import { UseFormReturn } from 'react-hook-form'
import ChunkDetail from '@/components/private/central-de-aprendizado/page-dinamic/chunk-detail'
import { cn } from '@/lib/utils'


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
    <main
      className='flex h-[80vh] w-full select-none flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6'
    >
      

      <div className={cn("w-full max-w-3xl p-4 space-y-4", activeCorrection && 'hidden')}>
         {/* DETALHES DO CHUNK  */}
        <ChunkDetail chunkDetail={chunkDetail} />

        {/* FORMULÁRIO DE CRIAÇÃO DE FRASE */}
        <FormCreateSentence
          chunkDetail={chunkDetail}
          form={form as unknown as UseFormReturn<{ userInput: string }>}
          handleFormSubmit={handleFormSubmit}
        />
      </div> 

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
