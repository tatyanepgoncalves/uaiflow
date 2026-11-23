'use client'

import { BookOpen, Layers3, ShieldCheck, Waypoints } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import FiltersContexts from './filters-contexts'
import useContextosSection from './hooks/use-contextos-section'
import ListContexts from './list-contexts/list-contexts'
import SummaryCard from './summary-card'
import ContextsEmpty from './estado/contexts-empty'
import ContextsLoading from './estado/contexts-loading'
import ContextsError from './estado/contexts-error'
import ContextosHeader from './contextos-header'
import ContextUserSlug from './estado/context-user-slug'
import { cn } from '@/lib/utils'
import ListContextsSection from './list-contexts-section'

interface ContextosSectionProps {
  userSlug: string
  userId: string
}

export default function ContextosSection({ userSlug, userId }: ContextosSectionProps) {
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
    refetchUserContexts
  } = useContextosSection({ userSlug })

  function renderContent() {
    if (!userSlug) {
      return (
        <ContextUserSlug onRetry={refetchUserContexts} />
      )
    }
  
    if (isErrorUserContexts) {
      return (
        <ContextsError onRetry={refetchUserContexts} />
      )
    }
    
    // Carregando contextos
    if (isLoadingUserContexts) {
      return (
        <ContextsLoading />
      )
    }
    
    // Sem contextos criado
    if (!isLoadingUserContexts && listContexts.length === 0) {
      return (
        <ContextsEmpty hasNoContexts={hasNoContexts} />
      )
    }

    // Busca de filtro vazia
    if (!isLoadingUserContexts && filteredContexts.length === 0) {
      return (
        <ContextsEmpty hasNoContexts={hasNoContexts} />
      )
    }

    if (listContexts || filteredContexts.length > 0) {
      return (
        <div className='w-full space-y-5'>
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
              {primaryContext?.language.name ?? 'Nenhum idioma'}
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

  }


  return (
   <div  className={cn("flex-col flex min-h-[70dvh] w-full  items-center px-4 py-6 sm:px-6 lg:px-8", !listContexts && "justify-center") }>
    {renderContent()}
   </div>
  )
}