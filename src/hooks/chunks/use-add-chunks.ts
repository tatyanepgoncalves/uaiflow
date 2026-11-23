import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import type { CreateAIChunksForm } from '@/schemas/ia-chunks-schema'
import { createAiChunksSchema } from '@/schemas/ia-chunks-schema'
import { createChunksAI } from '@/services/ai-service'

export default function useAddChunks(languageId: string) {
  const router = useRouter()

  const form = useForm<
    z.input<typeof createAiChunksSchema>,
    any,
    CreateAIChunksForm
  >({
    defaultValues: {
      cefrLevelTarget: 'A1',
      expression: '',
      type: 'COLLOCATION',
    },
    resolver: zodResolver(createAiChunksSchema),
  })

  async function onGenerate(data: CreateAIChunksForm) {
    try {
      const response = await createChunksAI(languageId, data)

      if (!response.success) {
        toast.add({
          description: response.message || 'Falha ao gerar chunks de IA',
          title: `Chunk ${response.chunks} criado com sucesso.`,
          type: 'error',
        })

        return
      }

      const { chunks, message } = response

      toast.add({
        description: message || 'Chunk de IA gerados com sucesso',
        title: `Chunk ${chunks} criado com sucesso.`,
        type: 'success',
      })

      form.reset()
      router.refresh()
    } catch (error: any) {
      const message =
        error.data?.message || error.message || 'Tente novamente em instantes.'
      console.log(message)

      toast.add({
        description: message,
        title: 'Erro inesperado',
        type: 'error',
      })
    }
  }

  return { form, onGenerate, router }
}
