'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/toast'
import type { RateSentenceData } from '@/schemas/sentences/rate-sentence-schema'
import { rateSentence } from '@/services/sentences-service'

interface UseRateSentenceProps {
  sentenceId: string
}

export default function useRateSentence({ sentenceId }: UseRateSentenceProps) {
  const router = useRouter()

  const mutation = useMutation({
    mutationFn: (data: RateSentenceData) => rateSentence(sentenceId, data),
    onError: (error) => {
      console.error('Error rating sentence:', error)
      toast.add({
        description: error.message || 'Erro ao declarar avaliação da frase.',
        title: 'Erro ao gerar avaliação da frase',
        type: 'error',
      })
    },
    onSuccess: (response) => {
      toast.add({
        description:
          response.message || 'Avaliação da frase declarada com sucesso.',
        title: 'Avaliação declarada',
        type: 'success',
      })

      router.push('/central-de-aprendizado')
    },
  })

  return {
    mutation,
  }
}
