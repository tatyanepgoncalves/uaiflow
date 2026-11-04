import { useQuery } from '@tanstack/react-query'

import { getOrCreateChunks } from '@/services/ai-service'
import type { ChunkPracticeItem } from './use-word-cloud-practice'

interface UseCloudChunksProps {
  userContextId: string | null
}

export default function useCloudChunks({ userContextId }: UseCloudChunksProps) {
  const {
    data: chunksCloud,
    isError: isErrorChunksCloud,
    isLoading: isLoadingChunksCloud,
  } = useQuery({
    enabled: !!userContextId,
    queryFn: () => {
      if (!userContextId) {
        throw new Error('User context ID is required')
      }

      return getOrCreateChunks(userContextId)
    },
    queryKey: ['daily-chunks', userContextId],
  })

  // Mapeia os chunks adicionando fallback de tipo/nível caso venham nulos
  const chunks: ChunkPracticeItem[] = (chunksCloud?.chunks || []).map(
    (item: any) => ({
      associativePhoneticMethod: item.associativePhoneticMethod ?? '',
      cefrLevel: item.cefrLevel ?? 'A1',
      contextExamples: item.contextExamples ?? [],
      exampleSentence: item.exampleSentence,
      expression: item.expression,
      id: item.id,
      meaning: item.meaning,
      type: item.type ?? 'COLLOCATION',
    })
  )

  function handleCompleteChunk(chunkId: string, userInput: string) {
    console.log('Submeter para avaliação da IA:', { chunkId, userInput })
  }

  return {
    chunks,
    chunksCloud,
    handleCompleteChunk,
    isErrorChunksCloud,
    isLoadingChunksCloud,
  }
}
