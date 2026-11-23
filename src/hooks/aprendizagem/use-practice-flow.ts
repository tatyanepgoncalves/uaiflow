'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import useDashboard from '@/components/private/dashboard/hooks/use-dashboard'
import { toast } from '@/components/ui/toast'
import type { CreateSentenceData } from '@/schemas/sentence-schema'
import { createSentenceSchema } from '@/schemas/sentence-schema'
import { getDailyChunks } from '@/services/chunks-dialy-service'
import { createSentence } from '@/services/sentences-service'

interface UsePracticeFlowProps {
  userId: string
}

export function usePracticeFlow({ userId }: UsePracticeFlowProps) {
  const { selectedContext } = useDashboard(userId)
  const router = useRouter()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [userSentence, setUserSentence] = useState('')
  const [isFocusMode, setIsFocusMode] = useState(false)

  const {
    data: chunksPractice,
    isLoading: isLoadingChunksPractice,
    isError: isErrorChunksPractice,
    refetch: refetchChunksPractice,
  } = useQuery({
    enabled: !!selectedContext?.id,
    queryFn: () => getDailyChunks(selectedContext?.id ?? ''),
    queryKey: ['daily-chunks-practice'],
  })

  const chunks = chunksPractice?.chunks || []
  const currentChunk = chunks[currentIndex] || null
  const isCompleted =
    chunksPractice?.chunks ||
    (chunks.length > 0 && currentIndex >= chunks.length)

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
      return true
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

  useEffect(() => {
    function handleSubmitShortcut(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.key !== 'Enter' ||
        !(event.metaKey || event.ctrlKey)
      ) {
        return
      }

      const { target } = event
      if (!(target instanceof HTMLElement)) {
        return
      }

      const formElement = target.closest('form')
      if (!formElement) {
        return
      }

      event.preventDefault()
      formElement.requestSubmit()
    }

    document.addEventListener('keydown', handleSubmitShortcut)
    return () => document.removeEventListener('keydown', handleSubmitShortcut)
  }, [])

  return {
    chunksPractice,
    currentChunk,
    currentIndex,
    form,
    isCompleted,
    isErrorChunksPractice,
    isFocusMode,
    isLoadingChunksPractice,
    onSubmit,
    refetchChunksPractice,
    selectedContext,
    setCurrentIndex,
    setIsFocusMode,
    setUserSentence,
    userSentence,
  }
}
