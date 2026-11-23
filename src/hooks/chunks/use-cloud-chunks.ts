import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { getChunksPractice } from '@/services/ai-service'
import type { Chunks } from '@/types/chunks'
import type { ChunkPracticeItem } from './use-word-cloud-practice'

const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

function getCefrLevel(level: string | null): ChunkPracticeItem['cefrLevel'] {
  return cefrLevels.find((validLevel) => validLevel === level) ?? 'A1'
}

interface UseCloudChunksProps {
  userContextSlug: string
}

// Esta chave é a que a geração de chunks precisa invalidar.
export const dailyChunksKey = (userContextSlug: string) =>
  ['daily-chunks', userContextSlug] as const

export default function useCloudChunks({
  userContextSlug,
}: UseCloudChunksProps) {
  const {
    data: chunksCloud,
    isError: isErrorChunksCloud,
    isLoading: isLoadingChunksCloud,
    refetch: refetchChunksCloud,
  } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () => getChunksPractice(userContextSlug),
    queryKey: dailyChunksKey(userContextSlug),
  })

  // useMemo mantém a MESMA referência entre renders enquanto os dados não
  // mudam. Antes, o .map() criava um array novo a cada render, o que
  // invalidava o useMemo do embaralhamento e reordenava a nuvem toda vez.
  const chunks: ChunkPracticeItem[] = useMemo(
    () =>
      (chunksCloud?.chunks ?? []).map((item: Chunks) => ({
        cefrLevel: getCefrLevel(item.cefrLevel),
        contextExamples: item.contextExamples ?? [],
        expression: item.expression,
        explanationContext: item.explanationContext,
        id: item.id,
        meaning: item.meaning,
        slug: item.slug,
      })),
    [chunksCloud]
  )

  return {
    chunks,
    chunksCloud,
    isErrorChunksCloud,
    isLoadingChunksCloud,
    refetchChunksCloud,
  }
}
