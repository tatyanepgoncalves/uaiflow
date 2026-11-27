import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import type { CreateChunkForm } from '@/schemas/ia-chunks-schema'
import { createChunkSchema } from '@/schemas/ia-chunks-schema'
import { createChunk } from '@/services/ai-service'

export default function useCreateChunk(
  userContextSlug: string,
  languageId: string,
  onCreated: () => void
) {
  const form = useForm<
    z.input<typeof createChunkSchema>,
    unknown,
    CreateChunkForm
  >({
    defaultValues: {
      associativePhoneticMethod: '',
      cefrLevel: 'A2',
      commonMistake: '',
      contextExamples: [],
      exampleSentence: '',
      explanationContext: '',
      expression: '',
      grammarPattern: '',
      isSeparable: false,
      languageId,
      meaning: '',
      microCollocations: [],
      slug: '',
      type: 'COLLOCATION',
      usageContext: null,
      visuospatialAnchor: null,
    },
    resolver: zodResolver(createChunkSchema),
  })

  async function onSubmit(data: CreateChunkForm) {
    // Campos opcionais: string vazia vira null (o backend aceita nullish)
    const toNull = (value: string | null | undefined) =>
      value?.trim() ? value.trim() : null

    const payload: CreateChunkForm = {
      ...data,
      commonMistake: toNull(data.commonMistake),
      contextExamples: (data.contextExamples ?? []).filter(
        (line) => line.trim() !== ''
      ),
      grammarPattern: toNull(data.grammarPattern),
      microCollocations: data.microCollocations ?? [],
      usageContext: toNull(data.usageContext),
      visuospatialAnchor: toNull(data.visuospatialAnchor),
    }

    try {
      const response = await createChunk(userContextSlug, payload)

      toast.add({
        description: response.message,
        title: 'Chunk cadastrado com sucesso',
        type: 'success',
      })

      form.reset({
        associativePhoneticMethod: '',
        cefrLevel: 'A2',
        commonMistake: '',
        contextExamples: [],
        exampleSentence: '',
        explanationContext: '',
        expression: '',
        grammarPattern: '',
        isSeparable: false,
        languageId,
        meaning: '',
        microCollocations: [],
        slug: '',
        type: 'COLLOCATION',
        usageContext: null,
        visuospatialAnchor: null,
      })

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
