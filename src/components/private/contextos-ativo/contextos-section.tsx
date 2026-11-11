'use client'

import { BookOpen, Layers3, ShieldCheck, Waypoints } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import FiltersContexts from './filters-contexts'
import useContextosSection from './hooks/use-contextos-section'
import ListContexts from './list-contexts/list-contexts'
import SummaryCard from './summary-card'

interface ContextosSectionProps {
  userId: string
}

export default function ContextosSection({ userId }: ContextosSectionProps) {
  const {
    effectiveSelectedContextId,
    filteredContexts,
    hasNoContexts,
    isActive,
    isErrorUserContexts,
    isLoadingUserContexts,
    linkedLanguageCount,
    listContexts,
    nameLanguage,
    primaryContext,
    setIsActive,
    setNameLanguage,
    setSelectedContextId,
    totalChunks,
    activeContexts,
  } = useContextosSection({ userId })

  if (isErrorUserContexts) {
    return (
      <p className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-destructive text-sm">
        Não foi possível carregar seus contextos. Tente novamente em instantes.
      </p>
    )
  }

  return (
    <div className="w-full space-y-5">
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
          {primaryContext?.language.name ?? 'Nenhum idioma'}
        </SummaryCard>
      </section>

      <FiltersContexts
        isActive={isActive}
        searchTerm={nameLanguage}
        setIsActive={setIsActive}
        setSearchTerm={setNameLanguage}
      />

      {isLoadingUserContexts ? (
        <p className="py-12 text-center text-muted-foreground text-sm">
          Carregando seus contextos...
        </p>
      ) : null}
      {!isLoadingUserContexts && filteredContexts.length > 0 && (
        <ListContexts
          filteredContexts={filteredContexts}
          selectedContextId={effectiveSelectedContextId}
          setSelectedContextId={setSelectedContextId}
        />
      )}
      {!isLoadingUserContexts && filteredContexts.length === 0 && (
        <section className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-primary/30 border-dashed bg-card px-6 py-10 text-center">
          <BookOpen aria-hidden="true" className="mb-4 size-8 text-primary" />
          <h2 className="font-semibold text-foreground">
            {hasNoContexts
              ? 'Descubra ou crie um contexto'
              : 'Nenhum contexto encontrado'}
          </h2>
          <p className="mt-2 max-w-lg text-muted-foreground text-sm">
            {hasNoContexts
              ? 'Adicione um recorte de estudo por idioma, tema ou situação para organizar sua aprendizagem.'
              : 'Altere a busca ou os filtros para encontrar outros contextos.'}
          </p>
          {hasNoContexts ? (
            <Button
              className="mt-5 rounded-full"
              render={<Link href="/contexto" />}
            >
              Criar meu primeiro contexto
            </Button>
          ) : null}
        </section>
      )}

      <aside className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-white/10">
        <div className="flex items-start gap-4">
          <div className="hidden size-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary sm:flex">
            <Waypoints aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">
              Princípio de Encoding Specificity
              <span className="ml-2 inline-flex rounded-md border border-primary/20 bg-primary/5 px-2 py-0.5 font-medium text-primary text-xs">
                Neurociência Aplicada
              </span>
            </h2>
            <p className="mt-1 max-w-4xl text-muted-foreground text-sm leading-relaxed">
              Organizar vocabulário por contexto ajuda a praticar palavras e
              expressões nas situações em que serão utilizadas no dia a dia.
            </p>
          </div>
        </div>
      </aside>
    </div>
  )
}
