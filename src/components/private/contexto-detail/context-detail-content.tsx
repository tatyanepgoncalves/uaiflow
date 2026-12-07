'use client'

import { useParams } from 'next/navigation'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import CefrProgress from '../dashboard/cefr-progress'
import StatCard from '../dashboard/stat-card'
import { useUserObjectives } from '../metas-desafios/use-user-objectives'
import ContextDetailHeader from './context-detail-header'
import ContextDetailInfo from './context-detail-info'
import ContextDetailTabs from './context-detail-tabs'

export default function ContextDetailContent() {
  const { slug } = useParams<{ slug: string }>()

  const { isErrorUserContext, isLoadingUserContext, userContext } =
    useUserContextDetails(slug)

  const objectivesFlow = useUserObjectives({ userContextSlug: slug })

  if (isLoadingUserContext || !userContext) {
    return <p>Carregando...</p>
  }

  // O backend responde 404 para slug inexistente, então erro e "não
  // encontrado" caem no mesmo estado
  if (isErrorUserContext || !userContext) {
    return <p>Não encontrado</p>
  }

  const { language } = userContext
  const goal = userContext.dailyGoalChunks

  const accent = userContext.language.accent.name ?? ''

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:px-6 lg:max-w-full lg:px-8 lg:py-8">
      <ContextDetailHeader context={userContext} />

      <section
        aria-label="Resumo do contexto"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          hint={`em ${language.name}`}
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
          label="Para revisar"
          value={language.totalChunksToReview.toLocaleString('pt-BR')}
        />
        <StatCard
          hint="produzidas por você"
          label="Frases"
          value={language.totalSentences.toLocaleString('pt-BR')}
        />
        <StatCard
          hint={
            userContext.isActive
              ? 'meta diária do contexto'
              : 'ative para definir uma meta'
          }
          label="Meta diária"
          value={
            userContext.isActive
              ? `${goal} ${goal === 1 ? 'chunk' : 'chunks'}`
              : 'Incubação'
          }
        />
      </section>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
        <CefrProgress
          currentLevel={userContext.currentLevel}
          goalLevel={userContext.goalLevel}
        />
        <ContextDetailInfo accent={accent} context={userContext} />
      </div>

      <ContextDetailTabs
        chunksCount={language.totalChunks}
        isError={objectivesFlow.isErrorObjectives}
        isLoading={objectivesFlow.isLoadingObjectives}
        languageId={userContext.language.id}
        objectives={objectivesFlow.objectives}
        objectivesCount={objectivesFlow.objectives.length}
        onRetry={objectivesFlow.refetchObjectives}
        userContextSlug={userContext.slug}
      />
    </main>
  )
}
