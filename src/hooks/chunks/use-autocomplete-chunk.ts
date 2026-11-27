'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import type {
  AutocompleteChunksForm,
  CreateChunkForm,
} from '@/schemas/ia-chunks-schema'
import {
  autocompleteChunksSchema,
  createChunkSchema,
} from '@/schemas/ia-chunks-schema'
import { autocompleteChunksAI } from '@/services/ai-service'

interface useAutocompleteChunkProps {
  setAssociativePhoneticMethod: (val: string) => void
  setCefrLevelValue: (val: CreateChunkForm['cefrLevel']) => void
  setCognitiveTip: (val: string) => void
  setCommonMistake: (val: string) => void
  setContextExamples: (val: CreateChunkForm['contextExamples']) => void
  setContextPhrase: (val: string) => void
  setGrammarPattern: (val: string) => void
  setIsSeparable: (val: boolean) => void
  setMeaning: (val: string) => void
  setMicroCollocations: (val: CreateChunkForm['microCollocations']) => void
  setSelectedType: (val: CreateChunkForm['type']) => void
  setUsageContext: (val: CreateChunkForm['usageContext']) => void
  setVisuospatialAnchor: (val: CreateChunkForm['visuospatialAnchor']) => void
}

function applyAutocompleteChunk(
  chunkData: Partial<CreateChunkForm> | undefined,
  setters: Partial<useAutocompleteChunkProps>
) {
  if (!chunkData) {
    return
  }

  if (chunkData.meaning) {
    setters.setMeaning?.(
      Array.isArray(chunkData.meaning)
        ? chunkData.meaning.join(', ')
        : chunkData.meaning
    )
  }
  if (chunkData.exampleSentence) {
    setters.setContextPhrase?.(chunkData.exampleSentence)
  }
  if (chunkData.explanationContext) {
    setters.setCognitiveTip?.(chunkData.explanationContext)
  }
  if (chunkData.cefrLevel) {
    setters.setCefrLevelValue?.(chunkData.cefrLevel)
  }
  if (chunkData.associativePhoneticMethod) {
    setters.setAssociativePhoneticMethod?.(chunkData.associativePhoneticMethod)
  }
  if (chunkData.contextExamples !== undefined) {
    setters.setContextExamples?.(chunkData.contextExamples)
  }
  if (chunkData.isSeparable !== undefined) {
    setters.setIsSeparable?.(chunkData.isSeparable)
  }
  if (chunkData.microCollocations !== undefined) {
    setters.setMicroCollocations?.(chunkData.microCollocations)
  }
  if (chunkData.usageContext !== undefined) {
    setters.setUsageContext?.(chunkData.usageContext)
  }
  if (chunkData.visuospatialAnchor !== undefined) {
    setters.setVisuospatialAnchor?.(chunkData.visuospatialAnchor)
  }
  if (chunkData.type) {
    setters.setSelectedType?.(chunkData.type)
  }
  if (chunkData.grammarPattern) {
    setters.setGrammarPattern?.(chunkData.grammarPattern)
  }
  if (chunkData.commonMistake) {
    setters.setCommonMistake?.(chunkData.commonMistake)
  }
}

function normalizeAutocompleteChunk(
  chunkData: unknown
): Partial<CreateChunkForm> | undefined {
  if (
    typeof chunkData !== 'object' ||
    chunkData === null ||
    Array.isArray(chunkData)
  ) {
    return undefined
  }

  const data = chunkData as Record<string, unknown>
  const normalizedData = {
    ...data,
    microCollocations:
      data.microCollocations ?? data.micro_collocations ?? data.microllocations,
    usageContext: data.usageContext ?? data.usage_context,
    visuospatialAnchor:
      data.visuospatialAnchor ??
      data.visuospatial_anchor ??
      data.visuospacial_anchor,
  }
  const result = createChunkSchema.partial().safeParse(normalizedData)

  return result.success ? result.data : undefined
}

export default function useAutocompleteChunk(
  userContextSlug: string,
  setters: Partial<useAutocompleteChunkProps>
) {
  const form = useForm<
    z.input<typeof autocompleteChunksSchema>,
    unknown,
    AutocompleteChunksForm
  >({
    defaultValues: {
      cefrLevelValue: 'A2',
      expression: '',
      type: 'COLLOCATION',
    },
    resolver: zodResolver(autocompleteChunksSchema),
  })

  // Mutação para chamar o serviço de IA
  const autocompleteMutation = useMutation({
    mutationFn: async (data: AutocompleteChunksForm) =>
      await autocompleteChunksAI(userContextSlug, data),
    onError: (error: Error) => {
      toast.add({
        description: error.message || 'Tente novamente em instantes.',
        title: 'Erro ao gerar com IA',
        type: 'error',
      })

      console.log('Autocomplete Error: ', error)
    },
    onSuccess: (response) => {
      const chunkData = normalizeAutocompleteChunk(response?.chunk || response)

      if (!chunkData) {
        toast.add({
          description:
            'A resposta da IA não contém campos válidos para preencher.',
          title: 'Não foi possível aplicar o autocomplete',
          type: 'error',
        })
        return
      }

      applyAutocompleteChunk(chunkData, setters)
      toast.add({
        description: 'Os campos foram preenchidos automaticamente.',
        title: 'IA aplicada com sucesso!',
        type: 'success',
      })
    },
  })

  const onGenerate = (data: AutocompleteChunksForm) => {
    if (!data.expression.trim()) {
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
    onGenerate,
  }
}
