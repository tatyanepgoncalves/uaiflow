'use client'

import { Layers, MessageSquareQuote, RefreshCw, Target } from 'lucide-react'
import { useParams } from 'next/navigation'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useObjectives from '../../../hooks/objectives/use-objectives'
import CefrProgress from '../dashboard/cefr-progress'
import StatCard from '../dashboard/stat-card'
import ContextDetailHeader from './context-detail-header'
import ContextDetailInfo from './context-detail-info'
import ContextDetailTabs from './context-detail-tabs'

export default function ContextDetailContent() {
  const { slug } = useParams<{ slug: string }>()

  const {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  } = useUserContextDetails(slug)

  const objectivesFlow = useObjectives({ userContextSlug: slug })

  function renderContent() {
    if (isLoadingUserContext) {
      return <LoadingPage text="Carregando detalhes do contexto..." />
    }

    if (isErrorUserContext || !userContext) {
      return (
        <ErrorPage
          heading="Erro ao carregar o contexto"
          onRetry={refetchUserContext}
          text="Não foi possível encontrar este contexto ou ocorreu um erro ao carregar."
        />
      )
    }

    const { language } = userContext
    const goal = userContext.dailyGoalChunks

    return (
      <>
        <ContextDetailHeader context={userContext} />

        <section
          aria-label="Resumo do contexto"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <StatCard
            hint={`em ${language.name}`}
            icon={Layers}
            label="Chunks no acervo"
            value={language.totalChunks.toLocaleString('pt-BR')}
          />
          <StatCard
            highlight={language.totalChunksToReview > 0}
            hint={
              language.totalChunksToReview > 0
                ? 'prontos para revisão'
                : 'nada pendente agora'
            }
            icon={RefreshCw}
            label="Para revisar"
            value={language.totalChunksToReview.toLocaleString('pt-BR')}
          />
          <StatCard
            hint="produzidas por você"
            icon={MessageSquareQuote}
            label="Frases"
            value={language.totalSentences.toLocaleString('pt-BR')}
          />
          <StatCard
            hint={
              userContext.isActive
                ? 'meta diária do contexto'
                : 'ative para definir uma meta'
            }
            icon={Target}
            label="Meta diária"
            value={
              userContext.isActive
                ? `${goal} ${goal === 1 ? 'chunk' : 'chunks'}`
                : 'Incubação'
            }
          />
        </section>

        <div className="grid items-start gap-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <CefrProgress
              currentLevel={userContext.currentLevel}
              goalLevel={userContext.goalLevel}
            />
          </div>
          <ContextDetailInfo
            accent={userContext.language.accent}
            context={userContext}
          />
        </div>

        <ContextDetailTabs
          chunksCount={language.totalChunks}
          flow={objectivesFlow}
          languageId={userContext.language.id}
          objectivesCount={objectivesFlow.objectives.length}
          userContextSlug={userContext.slug}
        />
      </>
    )
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-5 sm:space-y-8 sm:px-6 sm:py-6 lg:px-8 lg:py-8 xl:max-w-full">
      {renderContent()}
    </div>
  )
}
