import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from '@/components/ui/toast'
import type { DraftSetters } from '@/helpers/create-context-helper'
import {
  applyDraft,
  DRAFT_STORAGE_KEY,
  readValidDraft,
  writeDraft,
} from '@/helpers/create-context-helper'
import type { CreateUserContextBodyData } from '@/schemas/user-contexto/create-user-context'
import { createUserContext } from '@/services/user-context-service'
import { TABS } from '@/types/contexto'
import type { CEFRLevel } from '@/types/uaiFlow'
import useChunks from '../use-chunks'
import useDefinicao from './use-definicao'
import useHobbiesInteresses from './use-hobbies-interests'
import useLanguageAccent from './use-language-accent'
import useLanguages from './use-languages'
import useNivelCefr from './use-nivel-cefr'
import useTemaConteudos from './use-tema-conteudos'

export default function useUserContext(initialLanguageSlug = 'ingles') {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<string>('contexto')

  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>('A1')
  const [activationMode, setActivationMode] = useState<'incubation' | 'active'>(
    'incubation'
  )

  const languageFlow = useLanguages()
  const topicsFlow = useTemaConteudos()
  const hobbiesFlow = useHobbiesInteresses()
  const accentFlow = useLanguageAccent(languageFlow.selectedLanguage?.id || '')
  const levelCefrFlow = useNivelCefr()
  const chunksFlow = useChunks()

  const definicaoFlow = useDefinicao()

  const draftSetters = useMemo<DraftSetters>(
    () => ({
      setActivationMode,
      setActiveTab,
      setCefrCurrentLevel: levelCefrFlow.setCurrentLevel,
      setCefrTargetLevel: levelCefrFlow.setTargetLevel,
      setCurrentLevel,
      setCustomHobbies: hobbiesFlow.setCustomHobbies,
      setCustomTopics: topicsFlow.setCustomTopics,
      setDailyGoalChunks: chunksFlow.setDailyGoalChunks,
      setDescription: definicaoFlow.setDescription,
      setFavoriteHobbies: hobbiesFlow.setFavoriteHobbies,
      setFavoriteTopics: topicsFlow.setFavoriteTopics,
      setSelectedAccent: accentFlow.setSelectedAccent,
      setSelectedLanguageCode: languageFlow.setSelectedLanguageCode,
      setTitle: definicaoFlow.setTitle,
    }),
    [
      accentFlow.setSelectedAccent,
      chunksFlow.setDailyGoalChunks,
      hobbiesFlow.setCustomHobbies,
      hobbiesFlow.setFavoriteHobbies,
      languageFlow.setSelectedLanguageCode,
      levelCefrFlow.setCurrentLevel,
      levelCefrFlow.setTargetLevel,
      topicsFlow.setCustomTopics,
      topicsFlow.setFavoriteTopics,
      definicaoFlow.setTitle,
      definicaoFlow.setDescription,
    ]
  )

  const applyContextPreset = useCallback(
    (preset: { description: string; title: string }) => {
      definicaoFlow.setTitle(preset.title)
      definicaoFlow.setDescription(preset.description)
    },
    [definicaoFlow]
  )

  const [isDraftReady, setIsDraftReady] = useState(false)
  const skipNextWriteRef = useRef<boolean>(false)

  useEffect(() => {
    const draft = readValidDraft()
    if (draft) {
      skipNextWriteRef.current = true
      applyDraft(draft, draftSetters)
    }
    setIsDraftReady(true)
  }, [draftSetters])

  useEffect(() => {
    if (!isDraftReady) {
      return
    }

    if (skipNextWriteRef.current) {
      skipNextWriteRef.current = false
      return
    }

    writeDraft({
      activationMode,
      activeTab,
      currentCefr: levelCefrFlow.currentLevel,
      customHobbies: hobbiesFlow.customHobbies,
      customTopics: topicsFlow.customTopics,
      dailyGoalChunks: chunksFlow.dailyGoalChunks,
      description: definicaoFlow.description,
      favoriteHobbies: hobbiesFlow.favoriteHobbies,
      favoriteTopics: topicsFlow.favoriteTopics,
      savedAt: Date.now(),
      selectedAccent: accentFlow.selectedAccent,
      selectedLanguageCode: languageFlow.selectedLanguageCode,
      targetCefr: levelCefrFlow.targetLevel,
      title: definicaoFlow.title,
    })
  }, [
    isDraftReady,
    accentFlow.selectedAccent,
    activationMode,
    activeTab,
    chunksFlow.dailyGoalChunks,
    definicaoFlow.description,
    hobbiesFlow.customHobbies,
    hobbiesFlow.favoriteHobbies,
    languageFlow.selectedLanguageCode,
    levelCefrFlow.currentLevel,
    levelCefrFlow.targetLevel,
    definicaoFlow.title,
    topicsFlow.customTopics,
    topicsFlow.favoriteTopics,
  ])

  const clearDraft = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY)
    }
  }, [])

  const stepCompletion = useMemo<Record<string, boolean>>(
    () => ({
      contexto: Boolean(
        definicaoFlow.title.trim() && definicaoFlow.description.trim()
      ),
      cenario:
        topicsFlow.favoriteTopics.length > 0 ||
        hobbiesFlow.favoriteHobbies.length > 0,
      'idioma-nivel': Boolean(languageFlow.selectedLanguage),
      cefr: true,
      ritmo:
        chunksFlow.dailyGoalChunks >= 1 && chunksFlow.dailyGoalChunks <= 100,
    }),
    [
      definicaoFlow.title,
      definicaoFlow.description,
      topicsFlow.favoriteTopics.length,
      hobbiesFlow.favoriteHobbies.length,
      languageFlow.selectedLanguage,
      chunksFlow.dailyGoalChunks,
    ]
  )

  const isStepAccessible = useCallback(
    (targetTab: string) => {
      const targetIndex = TABS.findIndex((tab) => tab.value === targetTab)
      if (targetIndex <= 0) {
        return true
      }

      return TABS.slice(0, targetIndex).every(
        (prevStep) => stepCompletion[prevStep.value]
      )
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
        toast.add({
          description:
            'O contexto foi criado, mas não recebemos seu identificador para abrir as metas.',
          title: 'Não foi possível abrir as metas',
          type: 'error',
        })
        return
      }

      clearDraft()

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

  const isAllRequiredComplete = Boolean(
    stepCompletion.contexto &&
      stepCompletion['idioma-nivel'] &&
      stepCompletion.cefr &&
      stepCompletion.ritmo
  )

  const { selectedLanguage } = languageFlow

  const handleSubmitAll = useCallback(() => {
    const contextTitle = definicaoFlow.title.trim()
    const contextDescription = definicaoFlow.description.trim()

    if (!(contextTitle && contextDescription && selectedLanguage)) {
      return
    }

    submitContextMutation.mutate({
      currentLevel: levelCefrFlow.currentLevel,
      goalLevel: levelCefrFlow.targetLevel,
      dailyGoalChunks: chunksFlow.dailyGoalChunks,
      description: contextDescription,
      interests: [...topicsFlow.favoriteTopics, ...hobbiesFlow.favoriteHobbies],
      isActive: activationMode !== 'incubation',
      languageSlug: selectedLanguage.slug || initialLanguageSlug,
      title: contextTitle,
    })
  }, [
    activationMode,
    selectedLanguage,
    topicsFlow.favoriteTopics,
    hobbiesFlow.favoriteHobbies,
    levelCefrFlow.currentLevel,
    levelCefrFlow.targetLevel,
    definicaoFlow.description,
    chunksFlow.dailyGoalChunks,
    initialLanguageSlug,
    submitContextMutation,
    definicaoFlow.title,
  ])

  const isFirstTab = activeTab === TABS[0].value
  const isLastTab = activeTab === TABS.at(-1)?.value
  const isCurrentStepComplete = Boolean(stepCompletion[activeTab])

  const handleNextTab = useCallback(() => {
    if (!isCurrentStepComplete) {
      return
    }

    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)
    if (currentIndex === TABS.length - 1 && isAllRequiredComplete) {
      handleSubmitAll()
      return
    }

    const nextTab = TABS[currentIndex + 1]
    if (nextTab) {
      setActiveTab(nextTab.value)
    }
  }, [activeTab, handleSubmitAll, isAllRequiredComplete, isCurrentStepComplete])

  const handleBackTab = useCallback(() => {
    const currentIndex = TABS.findIndex((tab) => tab.value === activeTab)
    const prevTab = TABS[currentIndex - 1]
    if (prevTab) {
      setActiveTab(prevTab.value)
    }
  }, [activeTab])

  const isNextDisabled =
    submitContextMutation.isPending ||
    !isCurrentStepComplete ||
    (isLastTab && !isAllRequiredComplete)

  return {
    accentFlow,
    applyContextPreset,
    activationMode,
    activeTab,
    chunksFlow,
    clearDraft,
    currentLevel,
    dailyGoalChunks: chunksFlow.dailyGoalChunks,
    description: definicaoFlow.description,
    handleBackTab,
    handleNextTab,
    handleSelectTab,
    handleSubmitAll,
    handleTitleChange: definicaoFlow.handleTitleChange,
    handleDescriptionChange: definicaoFlow.handleDescriptionChange,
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
    title: definicaoFlow.title,
    topicsFlow,
    definicaoFlow,
  }
}

export type UserContextFlow = ReturnType<typeof useUserContext>
