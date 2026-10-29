'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import {
  type AutocompleteChunksForm,
  autocompleteChunksSchema,
} from '@/schemas/ia-chunks-schema'
import { autocompleteChunksAI } from '@/services/ai-service'

export default function useAutocompleteChunk(languageId: string) {
  const [isOpen, setIsOpen] = useState(false)

  // Configuração do formulário com Zod
  const form = useForm<
    z.input<typeof autocompleteChunksSchema>,
    any,
    AutocompleteChunksForm
  >({
    defaultValues: {
      cefrLevelTarget: 'A2',
      expression: '',
      type: 'COLLOCATION',
    },
    resolver: zodResolver(autocompleteChunksSchema),
  })

  // Mutação para chamar o serviço de IA
  const autocompleteMutation = useMutation({
    mutationFn: async (data: AutocompleteChunksForm) =>
      await autocompleteChunksAI(languageId, data),
    onError: (error: Error) => {
      toast.add({
        description: error.message || 'Tente novamente em instantes.',
        title: 'Erro ao gerar com IA',
        type: 'error',
      })
    },
    onSuccess: (data) => {
      toast.add({
        description: 'Os campos foram preenchidos automaticamente.',
        title: 'IA aplicada com sucesso!',
        type: 'success',
      })

      // Atualiza os campos do formulário com o retorno da IA
      form.setValue('expression', form.getValues('expression'))

      // Aqui você pode expor os dados retornados (meaning, exampleSentence, etc.)
      // para injetar diretamente nos inputs do componente visual.
    },
  })

  const onGenerate = (data: AutocompleteChunksForm) => {
    if (!data.expression) {
      toast.add({
        description: 'Digite uma expressão antes de usar o autocompletar.',
        title: 'Campo obrigatório',
        type: 'error',
      })
      return
    }
    autocompleteMutation.mutate(data)
  }

  return {
    form,
    isGenerating: autocompleteMutation.isPending,
    isOpen,
    onGenerate,
    setIsOpen,
  }
}
