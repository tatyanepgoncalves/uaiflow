'use client'

import { cn } from '@/lib/utils'
import ContextUserSlug from './estado/context-user-slug'
import ContextsEmpty from './estado/contexts-empty'
import ContextsError from './estado/contexts-error'
import ContextsList from './estado/contexts-list'
import ContextsLoading from './estado/contexts-loading'
import useContextosSection from './hooks/use-contextos-section'

interface ContextosSectionProps {
  userSlug: string
}

export default function ContextosSection({ userSlug }: ContextosSectionProps) {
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
    refetchUserContexts,
  } = useContextosSection({ userSlug })

  function renderContent() {
    if (!userSlug) {
      return <ContextUserSlug onRetry={refetchUserContexts} />
    }

    if (isErrorUserContexts) {
      return <ContextsError onRetry={refetchUserContexts} />
    }

    // Carregando contextos
    if (isLoadingUserContexts) {
      return <ContextsLoading />
    }

    // Sem contextos criado
    if (!isLoadingUserContexts && listContexts.length === 0) {
      return <ContextsEmpty hasNoContexts={hasNoContexts} />
    }

    // Busca de filtro vazia
    if (!isLoadingUserContexts && filteredContexts.length === 0) {
      return <ContextsEmpty hasNoContexts={hasNoContexts} />
    }

    if (listContexts.length > 0 || filteredContexts.length > 0) {
      return (
        <ContextsList
          activeContexts={activeContexts}
          effectiveSelectedContextId={effectiveSelectedContextId}
          filteredContexts={filteredContexts}
          isActive={isActive}
          linkedLanguageCount={linkedLanguageCount}
          listContexts={listContexts}
          nameLanguage={nameLanguage}
          primaryContext={primaryContext}
          setIsActive={setIsActive}
          setNameLanguage={setNameLanguage}
          setSelectedContextId={setSelectedContextId}
          totalChunks={totalChunks}
        />
      )
    }
  }

  return (
    <div
      className={cn(
        'flex min-h-[70dvh] w-full flex-col items-center px-4 py-6 sm:px-6 lg:px-8',
        listContexts.length > 0 ? '' : 'justify-center'
      )}
    >
      {renderContent()}
    </div>
  )
}
