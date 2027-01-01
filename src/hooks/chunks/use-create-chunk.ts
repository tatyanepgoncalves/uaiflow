import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import type { CreateChunkForm } from '@/schemas/ia-chunks-schema'
import { createChunkSchema } from '@/schemas/ia-chunks-schema'
import { createChunk } from '@/services/ai-service'

interface UseCreateChunkProps {
  languageId: string
  onCreated: () => void
  userContextSlug: string
}

export default function useCreateChunk({
  userContextSlug,
  onCreated,
  languageId,
}: UseCreateChunkProps) {
  const queryClient = useQueryClient()

  const form = useForm<
    z.input<typeof createChunkSchema>,
    unknown,
    CreateChunkForm
  >({
    defaultValues: {
      associativePhoneticMethod: '',
      cefrLevel: 'A2',
      commonMistake: null,
      contextExamples: [],
      explanationContext: '',
      expression: '',
      grammarPattern: null,
      meaning: [],
      languageId,
      slug: userContextSlug,
      type: 'COLLOCATION',
    },
    resolver: zodResolver(createChunkSchema),
  })

  async function onSubmit(data: CreateChunkForm) {
    // Campos opcionais: string vazia vira null (o backend aceita nullish)
    const toNull = (value: string | null | undefined) =>
      value?.trim() ? value.trim() : null

    const normalizeMeaning = (value: string | string[]) => {
      const list = Array.isArray(value) ? value : [value]

      return list
        .flatMap((item) => item.split(','))
        .map((item) => item.trim())
        .filter(Boolean)
    }

    const payload: CreateChunkForm = {
      ...data,
      meaning: normalizeMeaning(data.meaning),
      commonMistake: toNull(data.commonMistake),
      contextExamples: data.contextExamples,
      explanationContext: data.explanationContext,
      grammarPattern: toNull(data.grammarPattern),
    }

    try {
      const response = await createChunk(userContextSlug, payload)

      await queryClient.invalidateQueries({
        queryKey: ['chunks', userContextSlug],
      })

      toast.add({
        description: response.message,
        title: 'Chunk cadastrado com sucesso',
        type: 'success',
      })

      form.reset()
      onCreated()
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Tente novamente em instantes.'

      toast.add({
        description: message,
        title: 'Erro inesperado ao cadastrar chunk',
        type: 'error',
      })
    }
  }

  return { form, onSubmit }
}
