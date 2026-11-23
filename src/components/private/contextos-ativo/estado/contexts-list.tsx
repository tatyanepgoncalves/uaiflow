import { BookOpen, Layers3, ShieldCheck, Waypoints } from 'lucide-react'
import type { UserContext } from '@/types/user-context'
import ContextosHeader from '../contextos-header'
import FiltersContexts from '../filters-contexts'
import ListContexts from '../list-contexts/list-contexts'
import SummaryCard from '../summary-card'

interface ContextsListProps {
  activeContexts: UserContext[]
  effectiveSelectedContextId: string | null
  filteredContexts: UserContext[]
  isActive: boolean | null
  linkedLanguageCount: number
  listContexts: UserContext[]
  nameLanguage: string
  primaryContext: UserContext
  setIsActive: (active: boolean | null) => void
  setNameLanguage: (nameLanguage: string) => void
  setSelectedContextId: (contextId: string | null) => void
  totalChunks: number
}

export default function ContextsList({
  activeContexts,
  effectiveSelectedContextId,
  isActive,
  linkedLanguageCount,
  nameLanguage,
  primaryContext,
  setIsActive,
  setNameLanguage,
  setSelectedContextId,
  totalChunks,
  listContexts,
  filteredContexts,
}: ContextsListProps) {
  return (
    <div className="w-full space-y-5">
      <ContextosHeader />
      <section
        aria-label="Resumo dos contextos"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCard
          detail={`${activeContexts.length} ativos · ${listContexts.length - activeContexts.length} incubados`}
          icon={BookOpen}
          label="Total de Contextos"
        >
          {listContexts.length}{' '}
          {listContexts.length === 1 ? 'contexto' : 'contextos'}
        </SummaryCard>
        <SummaryCard
          detail={`${linkedLanguageCount} idiomas vinculados`}
          icon={Layers3}
          label="Chunks Vinculados"
        >
          {totalChunks.toLocaleString('pt-BR')} chunks
        </SummaryCard>
        <SummaryCard
          detail={`${activeContexts.length} contextos em aprendizagem ativa`}
          icon={ShieldCheck}
          label="Trilhas Ativas"
        >
          {activeContexts.length} ativos
        </SummaryCard>
        <SummaryCard
          detail={
            primaryContext
              ? `Objetivo ${primaryContext.goalLevel}`
              : 'Crie um contexto para começar'
          }
          icon={Waypoints}
          label="Idioma em Foco"
        >
          {primaryContext.language.name}
        </SummaryCard>
      </section>

      <div className="w-full space-y-5">
        <FiltersContexts
          isActive={isActive}
          searchTerm={nameLanguage}
          setIsActive={setIsActive}
          setSearchTerm={setNameLanguage}
        />

        <ListContexts
          filteredContexts={filteredContexts}
          selectedContextId={effectiveSelectedContextId}
          setSelectedContextId={setSelectedContextId}
        />
      </div>
    </div>
  )
}
