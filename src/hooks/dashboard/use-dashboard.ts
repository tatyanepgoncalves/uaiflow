'use client'

import { useMemo } from 'react'
import useContexts from '@/hooks/contexts/use-contexts'
import useModalContext from '@/hooks/contexts/use-modal-context'
import type { UserContext } from '@/types/user-context'

export default function useDashboard(userSlug: string) {
  const {
    userContexts,
    isLoadingUserContexts,
    isErrorUserContexts,
    refetchUserContexts,
  } = useContexts(userSlug)
  const { selectedContextId } = useModalContext()

  const selectedContext = useMemo<UserContext | undefined>(() => {
    if (!Array.isArray(userContexts)) {
      return
    }
    const list = userContexts as UserContext[]

    return (
      list.find((context) => context.id === selectedContextId) ??
      list.find((context) => context.isActive) ??
      list[0]
    )
  }, [userContexts, selectedContextId])

  const language = selectedContext?.language

  const stats = {
    chunksToReview: language?.totalChunksToReview ?? 0,
    // Contexto incubado não tem meta ativa
    dailyGoal: selectedContext?.isActive ? selectedContext.dailyGoalChunks : 0,
    totalChunks: language?.totalChunks ?? 0,
    totalSentences: language?.totalSentences ?? 0,
  }

  return {
    isErrorUserContexts,
    isLoadingUserContexts,
    selectedContext,
    stats,
    refetchUserContexts,
    userContexts,
  }
}

export type DashboardStats = ReturnType<typeof useDashboard>['stats']
