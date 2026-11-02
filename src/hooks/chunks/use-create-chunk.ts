import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'
import { toast } from '@/components/ui/toast'
import {
  type CreateChunkForm,
  createChunkSchema,
} from '@/schemas/ia-chunks-schema'
import { createChunk } from '@/services/ai-service'

export default function useCreateChunk(
  userContextId: string,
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
    const payload = {
      ...data,
      usageContext: data.usageContext ?? '',
      visuospatialAnchor: data.visuospatialAnchor ?? '',
    }

    try {
      const response = await createChunk(userContextId, payload)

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

      console.log('Error de adição de chunk: ', message)

      toast.add({
        description: message,
        title: 'Erro inesperado ao cadastrar chunk',
        type: 'error',
      })
    }
  }

  return { form, onSubmit }
}
