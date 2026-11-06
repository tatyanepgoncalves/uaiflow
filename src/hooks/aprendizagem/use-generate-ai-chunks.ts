// hooks/use-generate-ai-chunks.ts
'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { GenerateAIChunksForm } from '@/schemas/ia/generate-ai-chunks-schema'
import { generateAiChunks } from '@/services/ai-service'

interface UseGenerateAiChunksProps {
  topics: string[]
  userContextId?: string
}

export function useGenerateAiChunks({
  topics,
  userContextId,
}: UseGenerateAiChunksProps) {
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: (data: GenerateAIChunksForm) => {
      if (!userContextId) {
        throw new Error('Contexto de aprendizado não encontrado.')
      }
      return generateAiChunks(userContextId, data)
    },
    onError: (error: unknown) => {
      const message =
        error instanceof Error ? error.message : 'Tente novamente em instantes.'
      console.log(message)
      toast.add({
        description: message,
        title: 'Erro ao gerar chunks com IA',
        type: 'error',
      })
    },
    onSuccess: (data) => {
      toast.add({
        description:
          data.message ||
          'Novos blocos lexicais foram adicionados ao seu acervo.',
        title: 'Chunks gerados com sucesso!',
        type: 'success',
      })
      router.refresh()
    },
  })

  function generateChunks() {
    if (!userContextId) {
      toast.add({
        description: 'Selecione um contexto de aprendizado e tente novamente.',
        title: 'Contexto não encontrado',
        type: 'error',
      })
      return
    }

    const topic = topics.filter((value) => value.trim().length > 0)
    if (topic.length === 0) {
      toast.add({
        description:
          'Adicione interesses ou objetivos ao contexto para personalizar os chunks.',
        title: 'Temas não encontrados',
        type: 'error',
      })
      return
    }

    mutation.mutate({ topic, userContextId })
  }

  return {
    generateChunks,
    isGenerating: mutation.isPending,
  }
}
