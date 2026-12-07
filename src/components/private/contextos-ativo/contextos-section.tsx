'use client'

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
    activeContexts,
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
    refetchUserContexts,
    setIsActive,
    setNameLanguage,
    setSelectedContextId,
    totalChunks,
  } = useContextosSection({ userSlug })

  function renderContent() {
    if (!userSlug) {
      return <ContextUserSlug onRetry={refetchUserContexts} />
    }
    if (isErrorUserContexts) {
      return <ContextsError onRetry={refetchUserContexts} />
    }
    if (isLoadingUserContexts) {
      return <ContextsLoading />
    }
    if (listContexts.length === 0) {
      return <ContextsEmpty hasNoContexts={hasNoContexts} />
    }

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

  return (
    <main className="mx-auto w-full max-w-7xl p-4 sm:px-6 lg:max-w-full lg:px-8 lg:py-8">
      {renderContent()}
    </main>
  )
}
