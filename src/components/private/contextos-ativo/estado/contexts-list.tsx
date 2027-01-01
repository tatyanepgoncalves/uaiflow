import {
  BookOpen,
  Layers3,
  RotateCcw,
  SearchX,
  ShieldCheck,
  Waypoints,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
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

  const handleClear = () => {
    setNameLanguage('')
    setIsActive(null)
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <ContextosHeader />

      <dl
        aria-label="Resumo dos contextos"
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4"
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
          label="Blocos vinculados"
        >
          {totalChunks.toLocaleString('pt-BR')} blocos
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
          <div className="border-border/90 bg-card flex min-h-[30dvh] w-full flex-col items-center justify-center gap-3.5 rounded-3xl border border-dashed px-6 py-10 text-center dark:border-zinc-800">
            <span className="flex size-12 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 text-purple-700 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300">
              <SearchX aria-hidden="true" className="size-6" />
            </span>
            <div className="space-y-1">
              <p className="font-heading text-card-foreground text-base font-bold">
                Nenhum contexto encontrado
              </p>
              <p className="text-muted-foreground text-sm">
                Ajuste a busca ou limpe os filtros para visualizar suas trilhas.
              </p>
            </div>
            <Button
              className="h-10 gap-2 rounded-xl border-purple-500/25 px-4 font-semibold hover:bg-purple-500/10 dark:border-violet-400/25 dark:hover:bg-violet-500/15"
              nativeButton={true}
              onClick={handleClear}
              type="button"
              variant="outline"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              <span>Limpar filtros</span>
            </Button>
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
