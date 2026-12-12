import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import { updateChunkBySlug } from '@/services/chunks-service'

export default function useUpdateChunk(chunkSlug: string) {
  const queryClient = useQueryClient()
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: (data: UpdateChunkBySlugInput) =>
      updateChunkBySlug(chunkSlug, data),

    onSuccess: (res) => {
      toast.add({
        title: 'Atualizado!',
        description: res.message || 'Chunk atualizado com sucesso.',
        type: 'success',
      })

      const nextSlug = res.chunk?.slug

      queryClient.invalidateQueries({ queryKey: ['chunk', chunkSlug] })

      if (nextSlug && nextSlug !== chunkSlug) {
        queryClient.removeQueries({ queryKey: ['chunk', nextSlug] })
        router.replace(`/chunks/${encodeURIComponent(nextSlug)}`)
      }

      if (nextSlug) {
        queryClient.invalidateQueries({ queryKey: ['chunks', nextSlug] })
      }
    },

    onError: (error: unknown) => {
      toast.add({
        title: 'Erro ao atualizar chunk',
        description:
          error instanceof Error
            ? error.message
            : 'Não foi possível atualizar o chunk.',
        type: 'error',
      })
    },
  })

  return {
    isUpdating: mutation.isPending,
    updateChunk: mutation.mutateAsync,
  }
}
