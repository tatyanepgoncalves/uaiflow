import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { ExtractAiChunksBodyForm } from '@/schemas/ia/extract-chunks-schema'
import { extractAiChunks } from '@/services/ai-service'

export default function useExtractChunks(userContextSlug: string) {
  const queryClient = useQueryClient()
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: (data: ExtractAiChunksBodyForm) =>
      extractAiChunks(userContextSlug, data),
    onError: (error) => {
      toast.add({
        description:
          error.message || 'Não foi possível extrair chunks. Tente novamente.',
        title: 'Erro ao extrair chunks',
        type: 'error',
      })
    },
    onSuccess: ({ message }) => {
      toast.add({
        description: message || 'Chunks extraídos com sucesso!',
        title: 'Extração concluída',
        type: 'success',
      })
      router.refresh()
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ['daily-chunks', userContextSlug],
      }),
  })

  return {
    mutation,
    extractChunks: mutation.mutate,
  }
}
