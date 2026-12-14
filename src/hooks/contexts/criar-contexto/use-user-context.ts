import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import type { ChangeEvent } from 'react'
import { useCallback, useMemo, useState } from 'react'
import { toast } from '@/components/ui/toast'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import { createUserContext } from '@/services/user-context-service'
import { TABS } from '@/types/contexto'
// Sub-hooks de cada aba
import useChunks from '../use-chunks'
import useHobbiesInteresses from './use-hobbies-interests'
import useLanguageAccent from './use-language-accent'
import useLanguages from './use-languages'
import useNivelCefr from './use-nivel-cefr'
import useTemaConteudos from './use-tema-conteudos'

export type ContextStepValue =
  | 'contexto'
  | 'cenario'
  | 'idioma-nivel'
  | 'cefr'
  | 'ritmo'

export default function useUserContext(initialLanguageSlug = 'ingles') {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<string>('contexto')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [currentLevel, setCurrentLevel] = useState<
    'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  >('A1')
  const [activationMode, setActivationMode] = useState<'incubation' | 'active'>(
    'incubation'
  )

  const languageFlow = useLanguages()
  const topicsFlow = useTemaConteudos()
  const hobbiesFlow = useHobbiesInteresses()
  const accentFlow = useLanguageAccent(languageFlow.selectedLanguage?.id || '')
  const levelCefrFlow = useNivelCefr()
  const chunksFlow = useChunks()

  const stepCompletion = useMemo<Record<string, boolean>>(() => {
    const isContextoComplete = Boolean(title.trim() && description.trim())
    const isCenarioComplete =
      topicsFlow.favoriteTopics.length > 0 ||
      hobbiesFlow.favoriteHobbies.length > 0
    const isIdiomaComplete = Boolean(languageFlow.selectedLanguage)
    const isCefrComplete = [
      levelCefrFlow.currentLevel,
      levelCefrFlow.targetLevel,
    ].every(Boolean)
    const isRitmoComplete =
      chunksFlow.dailyGoalChunks >= 1 && chunksFlow.dailyGoalChunks <= 100

    return {
      contexto: isContextoComplete,
      cenario: isCenarioComplete,
      'idioma-nivel': isIdiomaComplete,
      cefr: isCefrComplete,
      ritmo: isRitmoComplete,
    }
  }, [
    title,
    description,
    topicsFlow.favoriteTopics.length,
    hobbiesFlow.favoriteHobbies.length,
    languageFlow.selectedLanguage,
    levelCefrFlow.currentLevel,
    levelCefrFlow.targetLevel,
    chunksFlow.dailyGoalChunks,
  ])

  const isStepAccessible = useCallback(
    (targetTab: string) => {
      const targetIndex = TABS.findIndex((tab) => tab.value === targetTab)
      if (targetIndex <= 0) {
        return true
      }

      // Só permite ir para a aba alvo se todas as etapas anteriores estiverem concluídas
      for (let i = 0; i < targetIndex; i += 1) {
        const prevStep = TABS[i]
        if (!stepCompletion[prevStep.value]) {
          return false
        }
      }

      return true
    },
    [stepCompletion]
  )

  const handleSelectTab = useCallback(
    (nextTab: string) => {
      if (!isStepAccessible(nextTab)) {
        toast.add({
          title: 'Complete a etapa anterior',
          description:
            'Preencha os campos obrigatórios da etapa atual antes de avançar.',
          type: 'warning',
        })
        return
      }
      setActiveTab(nextTab)
    },
    [isStepAccessible]
  )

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

  const isAllRequiredComplete = useMemo(
    () =>
      Boolean(
        stepCompletion.contexto &&
          stepCompletion['idioma-nivel'] &&
          stepCompletion.cefr &&
          stepCompletion.ritmo
      ),
    [stepCompletion]
  )

  const handleSubmitAll = useCallback(() => {
    const contextTitle = title.trim()
    const contextDescription = description.trim()
    if (
      !(contextTitle && contextDescription && languageFlow.selectedLanguage)
    ) {
      return
    }

    const combinedInterests = [
      ...topicsFlow.favoriteTopics,
      ...hobbiesFlow.favoriteHobbies,
    ]

    const isIncubationMode = activationMode === 'incubation'

    const payload: CreateUserContextBodyData = {
      currentLevel: levelCefrFlow.currentLevel,
      goalLevel: levelCefrFlow.targetLevel,
      dailyGoalChunks: chunksFlow.dailyGoalChunks,
      description: contextDescription,
      interests: combinedInterests,
      isActive: !isIncubationMode,
      languageSlug: languageFlow.selectedLanguage.slug || initialLanguageSlug,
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
    languageFlow.selectedLanguage,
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

  const isFirstTab = activeTab === TABS[0].value
  const isLastTab = activeTab === TABS.at(-1)?.value
  const isCurrentStepComplete = Boolean(stepCompletion[activeTab])

  const handleNextTab = useCallback(() => {
    if (!isCurrentStepComplete) {
      return
    }

    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)
    if (currentIndex === TABS.length - 1) {
      if (isAllRequiredComplete) {
        handleSubmitAll()
      }
    } else if (currentIndex >= 0) {
      setActiveTab(TABS[currentIndex + 1].value)
    }
  }, [activeTab, handleSubmitAll, isAllRequiredComplete, isCurrentStepComplete])

  const handleBackTab = useCallback(() => {
    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)

    if (currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1].value)
    }
  }, [activeTab])

  const isNextDisabled =
    submitContextMutation.isPending ||
    !isCurrentStepComplete ||
    (isLastTab && !isAllRequiredComplete)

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
    handleSelectTab,
    handleSubmitAll,
    handleTitleChange,
    hobbiesFlow,
    isCurrentStepComplete,
    isFirstTab,
    isLastTab,
    isNextDisabled,
    isStepAccessible,
    isSubmitting: submitContextMutation.isPending,
    languageFlow,
    levelCefrFlow,
    setActivationMode,
    setActiveTab: handleSelectTab,
    setCurrentLevel,
    setDailyGoalChunks: chunksFlow.setDailyGoalChunks,
    stepCompletion,
    title,
    topicsFlow,
  }
}

export type UserContextFlow = ReturnType<typeof useUserContext>
