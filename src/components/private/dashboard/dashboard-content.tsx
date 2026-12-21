'use client'

import { Flame, Layers, MessageSquareQuote, Target } from 'lucide-react'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import useDashboard from '@/hooks/dashboard/use-dashboard'
import CefrProgress from './cefr-progress'
import DashboardHeader from './dashboard-header'
import DashboardSidebar from './dashboard-sidebar'
import StatCard from './stat-card'
import StudyHub from './study-hub'

interface DashboardContentProps {
  userName: string
  userSlug: string
}

export default function DashboardContent({ userSlug }: DashboardContentProps) {
  const {
    isErrorUserContexts,
    isLoadingUserContexts,
    refetchUserContexts,
    selectedContext,
    stats,
    userContexts,
  } = useDashboard(userSlug)

  const goalLabel = selectedContext?.isActive
    ? `${stats.dailyGoal} ${stats.dailyGoal === 1 ? 'expressão' : 'expressões'}/dia`
    : 'Em pausa'

  function renderContent() {
    if (!selectedContext && isLoadingUserContexts) {
      return <LoadingPage text="A carregar o seu painel..." />
    }

    if (userContexts.length === 0) {
      return (
        <>
          <DashboardHeader selectedContext={selectedContext} />

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)]">
            <div className="min-w-0">
              <StudyHub selectedContext={selectedContext} />
            </div>
            <DashboardSidebar selectedContext={selectedContext} />
          </div>
        </>
      )
    }

    if (isErrorUserContexts && !selectedContext) {
      return (
        <ErrorPage
          heading="Erro ao carregar o painel"
          onRetry={refetchUserContexts}
          text="Não foi possível carregar o painel. Tente novamente."
        />
      )
    }

    if (selectedContext) {
      return (
        <>
          <DashboardHeader selectedContext={selectedContext} />

          <section
            aria-label="Resumo"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
          >
            <StatCard
              hint={`em ${selectedContext.language.name}`}
              icon={Layers}
              label="Expressões salvas"
              value={stats.totalChunks.toLocaleString('pt-BR')}
            />
            <StatCard
              highlight={stats.chunksToReview > 0}
              hint={
                stats.chunksToReview > 0
                  ? 'prontas para praticar'
                  : 'tudo feito por hoje'
              }
              icon={Flame}
              label="Para hoje"
              value={stats.chunksToReview.toLocaleString('pt-BR')}
            />
            <StatCard
              hint="escritas por si"
              icon={MessageSquareQuote}
              label="Frases criadas"
              value={stats.totalSentences.toLocaleString('pt-BR')}
            />
            <StatCard
              hint={
                selectedContext.isActive
                  ? 'meta diária da trilha'
                  : 'ative para definir uma meta'
              }
              icon={Target}
              label="Meta diária"
              value={goalLabel}
            />
          </section>

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)]">
            <div className="min-w-0 space-y-6">
              <StudyHub selectedContext={selectedContext} />
              <CefrProgress
                currentLevel={selectedContext.currentLevel}
                goalLevel={selectedContext.goalLevel}
              />
            </div>
            <DashboardSidebar selectedContext={selectedContext} />
          </div>
        </>
      )
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 py-2 sm:py-4 xl:max-w-full">
      {renderContent()}
    </main>
  )
}
