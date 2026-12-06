'use client'

import CefrProgress from './cefr-progress'
import DashboardHeader from './dashboard-header'
import DashboardSidebar from './dashboard-sidebar'
import useDashboard from './hooks/use-dashboard'
import StatCard from './stat-card'
import StudyHub from './study-hub'

interface DashboardContentProps {
  userName: string
  userSlug: string
}

export default function DashboardContent({
  userName,
  userSlug,
}: DashboardContentProps) {
  const { isErrorUserContexts, isLoadingUserContexts, selectedContext, stats } =
    useDashboard(userSlug)

  const isReady = !(isErrorUserContexts || isLoadingUserContexts)
  const goalLabel = selectedContext?.isActive
    ? `${stats.dailyGoal} ${stats.dailyGoal === 1 ? 'chunk' : 'chunks'}/dia`
    : 'Incubação'

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:px-6 lg:px-8 lg:py-8 xl:max-w-full">
      <DashboardHeader selectedContext={selectedContext} userName={userName} />

      {isErrorUserContexts ? (
        <p className="text-destructive py-16 text-center text-sm" role="alert">
          Não foi possível carregar seu dashboard. Tente novamente em instantes.
        </p>
      ) : null}

      {isLoadingUserContexts ? (
        <p
          aria-live="polite"
          className="text-description-primary py-16 text-center text-sm"
        >
          Carregando sua aprendizagem...
        </p>
      ) : null}

      {isReady ? (
        <>
          {selectedContext ? (
            <section
              aria-label="Resumo"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <StatCard
                hint={`em ${selectedContext.language.name}`}
                label="Chunks no acervo"
                value={stats.totalChunks.toLocaleString('pt-BR')}
              />
              <StatCard
                highlight={stats.chunksToReview > 0}
                hint={
                  stats.chunksToReview > 0
                    ? 'prontos para revisão'
                    : 'nada pendente agora'
                }
                label="Para revisar"
                value={stats.chunksToReview.toLocaleString('pt-BR')}
              />
              <StatCard
                hint="produzidas por você"
                label="Frases"
                value={stats.totalSentences.toLocaleString('pt-BR')}
              />
              <StatCard
                hint={
                  selectedContext.isActive
                    ? 'meta diária do contexto'
                    : 'ative para definir uma meta'
                }
                label="Meta diária"
                value={goalLabel}
              />
            </section>
          ) : null}

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
            <div className="min-w-0 space-y-6">
              <StudyHub selectedContext={selectedContext} />
              {selectedContext ? (
                <CefrProgress
                  currentLevel={selectedContext.currentLevel}
                  goalLevel={selectedContext.goalLevel}
                />
              ) : null}
            </div>

            <DashboardSidebar selectedContext={selectedContext} />
          </div>
        </>
      ) : null}
    </main>
  )
}
