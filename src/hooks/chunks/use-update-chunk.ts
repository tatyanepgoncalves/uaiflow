'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from '@/components/ui/toast'
import type { UpdateChunkBySlugInput } from '@/schemas/chunks/update-chunk-by-slug-schema'
import { updateChunkBySlugSchema } from '@/schemas/chunks/update-chunk-by-slug-schema'
import { updateChunkBySlug } from '@/services/chunks-service'

export default function useUpdateChunk(slug: string) {
  const queryClient = useQueryClient()

  const updateChunkMutation = useMutation({
    mutationFn: (data: UpdateChunkBySlugInput) =>
      updateChunkBySlug(slug, updateChunkBySlugSchema.parse(data)),
    onError: (error: Error) => {
      toast.add({
        description: error.message || 'Tente novamente em instantes.',
        title: 'Erro ao atualizar chunk',
        type: 'error',
      })
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['chunk-detail', slug] }),
        queryClient.invalidateQueries({ queryKey: ['chunks'] }),
      ])

      toast.add({
        description: 'As informações foram atualizadas.',
        title: 'Chunk atualizado com sucesso!',
        type: 'success',
      })
    },
  })

  return {
    isUpdating: updateChunkMutation.isPending,
    updateChunk: updateChunkMutation.mutate,
    updateChunkAsync: updateChunkMutation.mutateAsync,
  }
}
