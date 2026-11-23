'use client'

import { useMemo } from 'react'
import useContexts from '@/hooks/contexts/use-contexts'
import useModalContext from '@/hooks/contexts/use-modal-context'
import { getUniqueLanguageChunks } from '@/lib/get-unique-language-chunks'
import type { UserContext } from '@/types/user-context'

export default function useDashboard(userSlug: string) {
  const { userContexts, isLoadingUserContexts, isErrorUserContexts } =
    useContexts(userSlug)
  const { selectedContextId } = useModalContext()

  const safeUserContexts = Array.isArray(userContexts)
    ? (userContexts as UserContext[])
    : []

  const selectedContext = useMemo<UserContext | undefined>(
    () =>
      safeUserContexts.find((context) => context.id === selectedContextId) ??
      safeUserContexts.find((context) => context.isActive) ??
      safeUserContexts[0],
    [safeUserContexts, selectedContextId]
  )

  const selectedActiveContexts = useMemo(
    () => (selectedContext?.isActive ? [selectedContext] : []),
    [selectedContext]
  )

  const languages = useMemo(() => {
    const languagesById = new Map<
      string,
      { flag: string; id: string; name: string; totalChunks: number }
    >()

    for (const { language } of selectedActiveContexts) {
      const existingLanguage = languagesById.get(language.id)
      languagesById.set(language.id, {
        flag: language.accent?.flag || language.code,
        id: language.id,
        name: language.name,
        totalChunks: Math.max(
          existingLanguage?.totalChunks ?? 0,
          language.totalChunks
        ),
      })
    }

    return [...languagesById.values()].sort(
      (first, second) => second.totalChunks - first.totalChunks
    )
  }, [selectedActiveContexts])

  const dailyGoal = selectedActiveContexts.reduce(
    (total, context) => total + context.dailyGoalChunks,
    0
  )
  const totalChunks = getUniqueLanguageChunks(selectedActiveContexts)

  return {
    dailyGoal,
    isErrorUserContexts,
    isLoadingUserContexts,
    languages,
    selectedActiveContexts,
    selectedContext,
    selectedContextId,
    totalChunks,
  }
}
