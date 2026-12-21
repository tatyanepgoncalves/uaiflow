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

export default function DashboardContent({
  userName,
  userSlug,
}: DashboardContentProps) {
  const {
    isErrorUserContexts,
    isLoadingUserContexts,
    refetchUserContexts,
    selectedContext,
    stats,
    userContexts,
  } = useDashboard(userSlug)

  const goalLabel = selectedContext?.isActive
    ? `${stats.dailyGoal} ${stats.dailyGoal === 1 ? 'bloco' : 'blocos'}/dia`
    : 'Incubação'

  function renderContent() {
    if (!selectedContext && isLoadingUserContexts) {
      return <LoadingPage text="Carregando seu dashboard..." />
    }

    if (isErrorUserContexts && !selectedContext) {
      return (
        <ErrorPage
          heading="Error ao carregar dashboard"
          onRetry={refetchUserContexts}
          text="Não foi o dashboard. Tente novamente."
        />
      )
    }

    if (userContexts.length === 0) {
      return (
        <>
          <DashboardHeader
            selectedContext={selectedContext}
            userName={userName}
          />

          <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)]">
            <div className="min-w-0">
              <StudyHub selectedContext={selectedContext} />
            </div>
            <DashboardSidebar selectedContext={selectedContext} />
          </div>
        </>
      )
    }

    if (selectedContext) {
      return (
        <>
          <DashboardHeader
            selectedContext={selectedContext}
            userName={userName}
          />

          <section
            aria-label="Resumo"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
          >
            <StatCard
              hint={`em ${selectedContext.language.name}`}
              icon={Layers}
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
              icon={Flame}
              label="Para revisar"
              value={stats.chunksToReview.toLocaleString('pt-BR')}
            />
            <StatCard
              hint="produzidas por você"
              icon={MessageSquareQuote}
              label="Frases criadas"
              value={stats.totalSentences.toLocaleString('pt-BR')}
            />
            <StatCard
              hint={
                selectedContext.isActive
                  ? 'meta diária do contexto'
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
      )
    }
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 py-2 sm:py-4 xl:max-w-full">
      {renderContent()}
    </main>
  )

  // return (
  //   <div>
  //     {dashboard.isLoadingUserContexts &&
  //     !dashboard.isErrorUserContexts &&
  //     !isReady ? (
  //       <LoadingPage text="Carregando sua aprendizagem..." />
  //     ) : null}

  //     {dashboard.isErrorUserContexts &&
  //     !dashboard.isLoadingUserContexts &&
  //     !isReady ? (
  //       <ErrorPage
  //         onRetry={dashboard.refetchUserContexts}
  //         text="Não foi possível carregar seu dashboard. Tente novamente em instantes."
  //       />
  //     ) : null}

  //     {!dashboard.isLoadingUserContexts &&
  //     isReady &&
  //     !dashboard.isErrorUserContexts ? (
  //       <>
  //         <DashboardHeader
  //           selectedContext={dashboard.selectedContext}
  //           userName={userName}
  //         />

  //         {dashboard.selectedContext ? (
  //           <section
  //             aria-label="Resumo"
  //             className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
  //           >
  //             <StatCard
  //               hint={`em ${dashboard.selectedContext.language.name}`}
  //               icon={Layers}
  //               label="Blocos de frases no acervo"
  //               value={dashboard.stats.totalChunks.toLocaleString('pt-BR')}
  //             />
  //             <StatCard
  //               highlight={dashboard.stats.chunksToReview > 0}
  //               hint={
  //                 dashboard.stats.chunksToReview > 0
  //                   ? 'prontos para revisão'
  //                   : 'nada pendente agora'
  //               }
  //               icon={Flame}
  //               label="Para revisar"
  //               value={dashboard.stats.chunksToReview.toLocaleString('pt-BR')}
  //             />
  //             <StatCard
  //               hint="produzidas por você"
  //               icon={MessageSquareQuote}
  //               label="Frases criadas"
  //               value={dashboard.stats.totalSentences.toLocaleString('pt-BR')}
  //             />
  //             <StatCard
  //               hint={
  //                 dashboard.selectedContext.isActive
  //                   ? 'meta diária do contexto'
  //                   : 'ative para definir uma meta'
  //               }
  //               icon={Target}
  //               label="Meta diária"
  //               value={goalLabel}
  //             />
  //           </section>
  //         ) : null}

  //         <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(19rem,1fr)]">
  //           <div className="min-w-0 space-y-6">
  //             <StudyHub selectedContext={dashboard.selectedContext} />
  //             {dashboard.selectedContext ? (
  //               <CefrProgress
  //                 currentLevel={dashboard.selectedContext.currentLevel}
  //                 goalLevel={dashboard.selectedContext.goalLevel}
  //               />
  //             ) : null}
  //           </div>
  //           <DashboardSidebar selectedContext={dashboard.selectedContext} />
  //         </div>
  //       </>
  //     ) : null}
  //   </div>
  // )
}
