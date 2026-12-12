import { useQuery } from '@tanstack/react-query'
import { getChunkBySlug } from '@/services/chunks-service'

export default function useChunkDetail(slug: string) {
  const {
    data: chunkDetail,
    isLoading: isLoadingChunk,
    isError: isErrorChunk,
    refetch: refetchChunk,
  } = useQuery({
    enabled: !!slug,
    queryFn: () => getChunkBySlug(slug),
    queryKey: ['chunk-detail', slug],
  })

  return {
    chunkDetail,
    isErrorChunk,
    isLoadingChunk,
    refetchChunk,
  }
}
