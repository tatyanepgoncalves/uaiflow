import { useQuery } from '@tanstack/react-query'

import { getOrCreateChunks } from '@/services/ai-service'
import type { Chunks } from '@/types/chunks'
import type { ChunkPracticeItem } from './use-word-cloud-practice'

const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

function getCefrLevel(level: string | null): ChunkPracticeItem['cefrLevel'] {
  return cefrLevels.find((validLevel) => validLevel === level) ?? 'A1'
}

interface UseCloudChunksProps {
  userContextSlug: string | null
}

export default function useCloudChunks({
  userContextSlug,
}: UseCloudChunksProps) {
  const {
    data: chunksCloud,
    isError: isErrorChunksCloud,
    isLoading: isLoadingChunksCloud,
  } = useQuery({
    enabled: !!userContextSlug,
    queryFn: () => {
      if (!userContextSlug) {
        throw new Error('O slug do contexto do usuário é obrigatório')
      }

      return getOrCreateChunks(userContextSlug)
    },
    queryKey: ['daily-chunks', userContextSlug],
  })

  // A camada de serviço normaliza e valida o slug antes de expor a nuvem.
  const chunks: ChunkPracticeItem[] = (chunksCloud?.chunks || []).map(
    (item: Chunks) => ({
      associativePhoneticMethod: item.associativePhoneticMethod,
      audioUrl: item.audioUrl ?? null,
      cefrLevel: getCefrLevel(item.cefrLevel),
      contextExamples: item.contextExamples ?? [],
      exampleSentence: item.exampleSentence,
      expression: item.expression,
      id: item.id,
      language: item.language,
      meaning: item.meaning,
      slug: item.slug,
      type: item.type,
    })
  )

  return {
    chunks,
    chunksCloud,
    isErrorChunksCloud,
    isLoadingChunksCloud,
  }
}
