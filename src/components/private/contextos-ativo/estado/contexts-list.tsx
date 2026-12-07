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
  primaryContext?: UserContext
  setIsActive: (active: boolean | null) => void
  setNameLanguage: (nameLanguage: string) => void
  setSelectedContextId: (contextId: string | null) => void
  totalChunks: number
}

export default function ContextsList({
  activeContexts,
  effectiveSelectedContextId,
  filteredContexts,
  isActive,
  linkedLanguageCount,
  listContexts,
  nameLanguage,
  primaryContext,
  setIsActive,
  setNameLanguage,
  setSelectedContextId,
  totalChunks,
}: ContextsListProps) {
  const total = listContexts.length
  const active = activeContexts.length

  function handleClear() {
    setNameLanguage('')
    setIsActive(null)
  }

  return (
    <div className="space-y-8">
      <ContextosHeader />

      <dl
        aria-label="Resumo dos contextos"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <SummaryCard
          detail={`${active} ativos • ${total - active} incubados`}
          icon={BookOpen}
          label="Total de contextos"
        >
          {total} {total === 1 ? 'contexto' : 'contextos'}
        </SummaryCard>
        <SummaryCard
          detail={`${linkedLanguageCount} ${linkedLanguageCount === 1 ? 'idioma vinculado' : 'idiomas vinculados'}`}
          icon={Layers3}
          label="Chunks vinculados"
        >
          {totalChunks.toLocaleString('pt-BR')} chunks
        </SummaryCard>
        <SummaryCard
          detail={`${active} em aprendizagem ativa`}
          icon={ShieldCheck}
          label="Trilhas ativas"
        >
          {active} {active === 1 ? 'ativa' : 'ativas'}
        </SummaryCard>
        <SummaryCard
          detail={
            primaryContext
              ? `Objetivo ${primaryContext.goalLevel}`
              : 'Ative um contexto para definir o foco'
          }
          icon={Waypoints}
          label="Idioma em foco"
        >
          {primaryContext?.language.name ?? '—'}
        </SummaryCard>
      </dl>

      <section aria-label="Seus contextos" className="space-y-5">
        <FiltersContexts
          isActive={isActive}
          searchTerm={nameLanguage}
          setIsActive={setIsActive}
          setSearchTerm={setNameLanguage}
        />

        {filteredContexts.length === 0 ? (
          <div className="flex min-h-[30dvh] flex-col items-center justify-center gap-3 text-center">
            <p className="text-heading-primary font-semibold">
              Nenhum contexto encontrado
            </p>
            <p className="text-description-primary text-sm">
              Ajuste a busca ou limpe os filtros.
            </p>
            <button
              className="text-primary-700 dark:text-secondary-300 hover:bg-surface-container focus-visible:ring-ring rounded-full px-4 py-2 text-sm font-semibold outline-none focus-visible:ring-2"
              onClick={handleClear}
              type="button"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <ListContexts
            filteredContexts={filteredContexts}
            selectedContextId={effectiveSelectedContextId}
            setSelectedContextId={setSelectedContextId}
          />
        )}
      </section>
    </div>
  )
}
