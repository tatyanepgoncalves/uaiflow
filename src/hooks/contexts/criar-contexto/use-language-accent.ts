import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { toast } from '@/components/ui/toast'
import { generateCode } from '@/lib/generates-slug'
import type { AccentItem } from '@/services/accent-service'
import { createAccent, getAccentsByLanguage } from '@/services/accent-service'

export default function useLanguageAccent(selectedLanguageId: string) {
  const queryClient = useQueryClient()
  const [customAccentName, setCustomAccentName] = useState('')
  const [customAccentDescription, setCustomAccentDescription] = useState('')
  const [customAccentFlag, setCustomAccentFlag] = useState('')
  const [selectedAccent, setSelectedAccent] = useState('')

  // Busca sotaques filtrados pelo ID do idioma selecionado
  const {
    data: apiAccents = [],
    isError: isErrorAccents,
    isLoading: isLoadingAccents,
  } = useQuery<AccentItem[]>({
    enabled: Boolean(selectedLanguageId),
    queryFn: () => getAccentsByLanguage(selectedLanguageId),
    queryKey: ['accents', selectedLanguageId],
  })

  // Mutation para criar sotaque vinculado ao idioma selecionado
  const createAccentMutation = useMutation({
    mutationFn: ({
      name,
      description,
      flag,
    }: {
      name: string
      description?: string
      flag?: string
    }) =>
      createAccent({ description, flag, languageId: selectedLanguageId, name }),
    // biome-ignore lint/suspicious/noExplicitAny: it's necessary
    onError: (error: any) => {
      toast.add({
        description: error?.message || 'Erro ao criar sotaque.',
        title: 'Erro ao adicionar sotaque',
        type: 'error',
      })
    },
    onSuccess: (newAccent) => {
      queryClient.invalidateQueries({
        queryKey: ['accents', selectedLanguageId],
      })
      setSelectedAccent(newAccent.name)
      setCustomAccentDescription('')
      setCustomAccentFlag('')
      setCustomAccentName('')
      toast.add({
        title: `Sotaque ${newAccent.name} adicionado com sucesso!`,
        type: 'success',
      })
    },
  })

  const handleCustomAccentChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const name = e.target.value

      setCustomAccentName(name)
      setCustomAccentFlag(generateCode(name))
    },
    []
  )

  const handleCustomAccentDescriptionChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCustomAccentDescription(e.target.value)
    },
    []
  )

  const handleCustomAccentFlagChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setCustomAccentFlag(e.target.value.toUpperCase().trim())
    },
    []
  )

  const addCustomAccent = useCallback(() => {
    const name = customAccentName.trim()
    const flag = customAccentFlag.trim()
    const description = customAccentDescription.trim()
    if (
      !(name && selectedLanguageId && flag && description) ||
      createAccentMutation.isPending
    ) {
      return
    }

    createAccentMutation.mutate({
      description,
      flag,
      name,
    })
  }, [
    customAccentDescription,
    customAccentFlag,
    customAccentName,
    selectedLanguageId,
    createAccentMutation,
  ])

  const handleKeyDownAccent = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        addCustomAccent()
      }
    },
    [addCustomAccent]
  )

  const toggleAccent = (accent: string) => {
    setSelectedAccent((prev) => (prev === accent ? '' : accent))
  }

  const availableAccents = apiAccents

  return {
    addCustomAccent,
    availableAccents,
    customAccentDescription,
    customAccentFlag,
    customAccentName,
    handleCustomAccentChange,
    handleCustomAccentDescriptionChange,
    handleCustomAccentFlagChange,
    handleKeyDownAccent,
    isCreatingAccent: createAccentMutation.isPending,
    isErrorAccents,
    isLoadingAccents,
    selectedAccent,
    setSelectedAccent,
    toggleAccent,
    setCustomAccentDescription,
    setCustomAccentFlag,
    setCustomAccentName,
  }
}
