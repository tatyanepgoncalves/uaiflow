import { useMutation, useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import { deleteChunkBySlug, getChunkBySlug } from '@/services/chunks-service'

export default function useChunkDetail(slug: string) {
  const router = useRouter()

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

  const mutation = useMutation({
    mutationFn: () => deleteChunkBySlug(slug),
    onSuccess: ({ message }) => {
      toast.add({
        title: 'Expressão excluída com sucesso!',
        description: message,
        type: 'success',
      })

      router.push('/acervo')
    },
    onError: (error) => {
      toast.add({
        title: 'Erro ao excluir chunk!',
        description: error.message,
        type: 'error',
      })
    },
  })

  return {
    chunkDetail,
    isErrorChunk,
    isLoadingChunk,
    refetchChunk,
    mutation,
  }
}
