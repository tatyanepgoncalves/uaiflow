'use client'

import type { UserContext } from '@/types/types'
import DashboardHeader from './dashboard-header'
import DashboardSidebar from './dashboard-sidebar'
import useDashboard from './hooks/use-dashboard'
import StudyHub from './study-hub'

interface DashboardContentProps {
  userContexts: UserContext[]
  userId: string
  userName: string
}

export default function DashboardContent({
  userId,
  userName,
  userContexts,
}: DashboardContentProps) {
  const {
    dailyGoal,
    isErrorUserContexts,
    isLoadingUserContexts,
    languages,
    selectedActiveContexts,
    selectedContext,
    totalChunks,
  } = useDashboard(userId)

  return (
    <main className="mx-auto w-full px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-8 max-2xl:max-w-7xl">
        <DashboardHeader
          dailyGoal={dailyGoal}
          selectedContext={selectedContext}
          userName={userName}
        />

        {isErrorUserContexts ? (
          <p
            className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-destructive text-sm"
            role="alert"
          >
            Não foi possível carregar seu dashboard. Tente novamente em
            instantes.
          </p>
        ) : null}
        {!isErrorUserContexts && isLoadingUserContexts && (
          <p
            aria-live="polite"
            className="py-16 text-center text-muted-foreground text-sm"
          >
            Carregando sua aprendizagem...
          </p>
        )}
        {!(isErrorUserContexts || isLoadingUserContexts) && (
          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(18rem,0.95fr)]">
            <StudyHub
              activeContexts={selectedActiveContexts}
              selectedContext={selectedContext}
            />
            <DashboardSidebar
              languages={languages}
              selectedContext={selectedContext}
              totalChunks={totalChunks}
            />
          </div>
        )}
      </div>
    </main>
  )
}
