'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/toast'
import type { CreateSentenceData } from '@/schemas/sentence-schema'
import { createSentenceSchema } from '@/schemas/sentence-schema'
import { createSentence } from '@/services/sentences-service'

export default function useCreateSentence() {
  const router = useRouter()

  const form = useForm<CreateSentenceData>({
    defaultValues: {
      audioUrl: null,
      userInput: '',
    },
    resolver: zodResolver(createSentenceSchema),
  })

  async function onSubmit(slug: string, data: CreateSentenceData) {
    if (!slug) {
      toast.add({
        description: 'Não foi possível identificar a expressão selecionada.',
        title: 'Erro ao criar frase',
        type: 'error',
      })

      return false
    }

    const payload = {
      ...data,
    }
    try {
      // Executa a criação de frase no server
      const response = await createSentence(slug, payload)

      if (!response.success) {
        toast.add({
          description: response.error,
          title: 'Erro ao criar frase',
          type: 'error',
        })

        return false
      }

      const { message } = response

      toast.add({
        description:
          message ||
          `Frase ${payload.userInput} criada, avaliada e progresso SRS atualizado com sucesso!`,
        title: 'Frase criada com sucesso',
        type: 'success',
      })

      router.refresh()
      return response
    } catch (error: unknown) {
      console.log('Error', error)
      toast.add({
        description:
          error instanceof Error
            ? error.message
            : 'Tente novamente em instantes.',
        title: 'Erro inesperado',
        type: 'error',
      })
      return false
    }
  }

  return {
    form,
    onSubmit,
  }
}
