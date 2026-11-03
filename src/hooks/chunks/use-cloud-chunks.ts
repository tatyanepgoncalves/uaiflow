import { useQuery } from '@tanstack/react-query'
import type { ChunkPracticeItem } from '@/components/private/aprendizagem/word-cloud-practice'
import { getOrCreateChunks } from '@/services/ai-service'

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

  const chunks: ChunkPracticeItem[] = []

  if (chunksCloud?.chunk) {
    if (Array.isArray(chunksCloud.chunk)) {
      chunks.push(...chunksCloud.chunk)
    } else {
      chunks.push(chunksCloud.chunk)
    }
  }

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
