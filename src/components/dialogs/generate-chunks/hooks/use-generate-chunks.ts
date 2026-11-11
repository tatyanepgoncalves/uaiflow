'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useFieldArray, useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import {
  type CreateAIChunksFormData,
  createAIChunksFormSchema,
} from '@/schemas/chunks-daily-schema'
import { createDailyChunks } from '@/services/chunks-dialy-service'

interface UseGenerateChunksProps {
  onSuccess?: () => void
  userContextId: string
}

export default function useGenerateChunks({
  userContextId,
  onSuccess,
}: UseGenerateChunksProps) {
  const form = useForm<
    z.input<typeof createAIChunksFormSchema>,
    CreateAIChunksFormData
  >({
    defaultValues: {
      cefrLevels: ['B1'],
      quantity: 5,
      topics: [{ context: '', topic: '' }],
      type: [],
    },
    resolver: zodResolver(createAIChunksFormSchema),
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'topics',
  })

  const mutation = useMutation({
    mutationFn: (data: CreateAIChunksFormData) =>
      createDailyChunks(userContextId, data),
    onError: (error: Error) => {
      toast.add({
        description: error.message || 'Tente novamente em instantes.',
        title: 'Erro ao gerar chunks',
        type: 'error',
      })
    },
    onSuccess: (response) => {
      toast.add({
        description:
          response.message ||
          `${response.chunks.length} novos chunks adicionados.`,
        title: 'Chunks gerados com sucesso!',
        type: 'success',
      })
      form.reset()
      onSuccess?.()
    },
  })

  const onSubmit = form.handleSubmit((data) => {
    mutation.mutate(data)
  })

  return {
    append,
    fields,
    form,
    isGenerating: mutation.isPending,
    onSubmit,
    remove,
  }
}
