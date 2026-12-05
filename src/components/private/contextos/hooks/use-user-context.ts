import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import type { ChangeEvent } from 'react'
import { useCallback, useState } from 'react'
import { toast } from '@/components/ui/toast'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import { createUserContext } from '@/services/user-context-service'
import { TABS } from '@/types/contexto'
// Sub-hooks de cada aba
import useChunks from './use-chunks'
import useHobbiesInteresses from './use-hobbies-interests'
import useLanguageAccent from './use-language-accent'
import useLanguages from './use-languages'
import useNivelCefr from './use-nivel-cefr'
import useTemaConteudos from './use-tema-conteudos'

export default function useUserContext(initialLanguageSlug = 'ingles') {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('contexto')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [currentLevel, setCurrentLevel] = useState<
    'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  >('A1')
  const [activationMode, setActivationMode] = useState<'incubation' | 'active'>(
    'incubation'
  )

  // Instâncias dos sub-hooks
  const languageFlow = useLanguages()
  const topicsFlow = useTemaConteudos()
  const hobbiesFlow = useHobbiesInteresses()
  const accentFlow = useLanguageAccent(languageFlow.selectedLanguage?.id || '')
  const levelCefrFlow = useNivelCefr()
  const chunksFlow = useChunks()

  // Mutação final para submeter o contexto consolidado
  const submitContextMutation = useMutation({
    mutationFn: (body: CreateUserContextBodyData) =>
      createUserContext(
        languageFlow.selectedLanguage?.id || initialLanguageSlug,
        body
      ),
    // biome-ignore lint/suspicious/noExplicitAny: it's necessary to display message
    onError: (error: any) => {
      toast.add({
        description: error?.message || 'Tente novamente em instantes.',
        title: 'Erro ao salvar contexto',
        type: 'error',
      })
    },
    // biome-ignore lint/suspicious/noExplicitAny: formato da resposta varia
    onSuccess: (response: any) => {
      const context = response?.context ?? response?.data?.context
      const slug = context?.slug

      if (!slug) {
        // Ajuda a descobrir o formato real que o backend devolve
        console.error('Resposta sem slug do contexto:', response)

        toast.add({
          description:
            'O contexto foi criado, mas não recebemos seu identificador para abrir as metas.',
          title: 'Não foi possível abrir as metas',
          type: 'error',
        })
        return
      }

      toast.add({
        title: 'Contexto de aprendizado criado com sucesso!',
        description:
          context?.title && context?.language?.name
            ? `Contexto de aprendizado criado ${context.title} para o idioma ${context.language.name}`
            : 'Contexto de aprendizado criado com sucesso!',
        type: 'success',
      })

      router.push(`/metas/${encodeURIComponent(slug)}`)
    },
  })

  // Função para compilar e disparar todos os dados
  const handleSubmitAll = useCallback(() => {
    const contextTitle = title.trim()
    const contextDescription = description.trim()
    if (!contextTitle) {
      return
    }

    // Agrupa interesses (Temas + Hobbies)
    const combinedInterests = [
      ...topicsFlow.favoriteTopics,
      ...hobbiesFlow.favoriteHobbies,
    ]

    // Agrupa metas de aprendizado (Metas específicas)

    const isIncubationMode = activationMode === 'incubation'

    const payload: CreateUserContextBodyData = {
      currentLevel: levelCefrFlow.currentLevel, // 'A1' | 'A2' | 'B1' | 'C1' | 'C2'
      goalLevel: levelCefrFlow.targetLevel, // 'A1' | 'A2' | 'B1' | 'C1' | 'C2'
      dailyGoalChunks: chunksFlow.dailyGoalChunks, // número de chunks diários
      description: contextDescription,
      interests: combinedInterests, // array de strings ou nulo
      isActive: !isIncubationMode,
      languageSlug: languageFlow.selectedLanguage?.slug || initialLanguageSlug,
      title: contextTitle,
    }

    submitContextMutation.mutate(payload)
  }, [
    activationMode,
    topicsFlow.favoriteTopics,
    hobbiesFlow.favoriteHobbies,
    levelCefrFlow.currentLevel,
    levelCefrFlow.targetLevel,
    description,
    chunksFlow.dailyGoalChunks,
    languageFlow.selectedLanguage?.slug,
    initialLanguageSlug,
    submitContextMutation,
    title,
  ])

  const handleTitleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value),
    []
  )

  const handleDescriptionChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) =>
      setDescription(event.target.value),
    []
  )

  // Validações de navegação
  const isFirstTab = activeTab === TABS[0].value
  const isLastTab = activeTab === TABS.at(-1)?.value

  // Lógica para avançar abas ou finalizar no último passo
  const handleNextTab = useCallback(() => {
    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)
    if (currentIndex === TABS.length - 1) {
      handleSubmitAll()
    } else if (currentIndex >= 0) {
      setActiveTab(TABS[currentIndex + 1].value)
    }
  }, [activeTab, handleSubmitAll])

  const handleBackTab = useCallback(() => {
    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)

    if (currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1].value)
    }
  }, [activeTab])

  return {
    accentFlow,
    activationMode,
    activeTab,
    chunksFlow,
    currentLevel,
    dailyGoalChunks: chunksFlow.dailyGoalChunks,
    description,
    handleBackTab,
    handleDescriptionChange,
    handleNextTab,
    handleSubmitAll,
    handleTitleChange,
    hobbiesFlow,
    isFirstTab,
    isLastTab,
    isNextDisabled:
      submitContextMutation.isPending ||
      (activeTab === TABS.at(-1)?.value && !title.trim()),
    isSubmitting: submitContextMutation.isPending,

    // Repassa os estados dos sub-hooks para as abas
    languageFlow,
    levelCefrFlow,
    setActivationMode,
    setActiveTab,
    setCurrentLevel,
    setDailyGoalChunks: chunksFlow.setDailyGoalChunks,
    title,
    topicsFlow,
  }
}

export type UserContextFlow = ReturnType<typeof useUserContext>
