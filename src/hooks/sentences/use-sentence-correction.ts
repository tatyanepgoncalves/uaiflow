// hooks/chunks/use-sentence-correction.ts
'use client'

import { useQuery } from '@tanstack/react-query'
import { getSentenceCorrection } from '@/services/sentences-service'

interface UseSentenceCorrectionProps {
  sentenceId?: string | null
}

export default function useSentenceCorrection({
  sentenceId,
}: UseSentenceCorrectionProps) {
  const { data, isLoading, isError, error } = useQuery({
    enabled: !!sentenceId, // Só executa se houver um ID de frase válido
    queryFn: () => getSentenceCorrection(sentenceId as string),
    queryKey: ['sentence-correction', sentenceId],
  })

  return {
    correction: data?.correction ?? null,
    errorCorrection: error,
    isErrorCorrection: isError,
    isLoadingCorrection: isLoading,
    message: data?.message ?? '',
  }
}
