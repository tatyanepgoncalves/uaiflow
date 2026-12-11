import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { GenerateChunkForm } from '@/schemas/ia-chunks-schema'
import { generateAiChunks } from '@/services/ai-service'

interface UseButtonGenerateChunksProps {
  data?: GenerateChunkForm
  userContextSlug: string
}

export default function useButtonGenerateChunks({
  userContextSlug,
  data = {},
}: UseButtonGenerateChunksProps) {
  const router = useRouter()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: () => generateAiChunks(userContextSlug, data),
    onError: (error) => {
      console.error('Error generating AI chunks:', error)
      toast.add({
        description:
          error.message || 'Erro ao gerar chunks com IA. Tente novamente.',
        title: 'Error ao gerar chunks',
        type: 'error',
      })
    },
    onSuccess: () => {
      toast.add({
        description: 'Chunks gerados com sucesso!',
        title: 'Sucesso',
        type: 'success',
      })

      router.refresh()
    },
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: ['daily-chunks', userContextSlug],
      }),
  })

  const handleClickGenerate = () => {
    mutation.mutate()
  }

  return {
    mutation,
    handleClickGenerate,
  }
}
