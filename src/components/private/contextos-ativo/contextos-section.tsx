'use client'

import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useContextosSection from '@/hooks/contexts/use-contextos-section'
import ContextsEmpty from './estado/contexts-empty'
import ContextsList from './estado/contexts-list'

interface ContextosSectionProps {
  userSlug: string
}

export default function ContextosSection({ userSlug }: ContextosSectionProps) {
  const contextActive = useContextosSection({ userSlug })

  function renderContent() {
    if (!userSlug) {
      return (
        <ParamsError
          description="Slug do usuário não fornecido"
          heading="Slug ausente"
          onRetry={contextActive.refetchUserContexts}
        />
      )
    }
    if (contextActive.isErrorUserContexts) {
      return (
        <ErrorPage
          onRetry={contextActive.refetchUserContexts}
          text="Contextos de usuários não encontrados"
        />
      )
    }
    if (contextActive.isLoadingUserContexts) {
      return <LoadingPage text="Carregando contextos..." />
    }
    if (contextActive.listContexts.length === 0) {
      return <ContextsEmpty hasNoContexts={contextActive.hasNoContexts} />
    }

    return (
      <ContextsList
        activeContexts={contextActive.activeContexts}
        effectiveSelectedContextId={contextActive.effectiveSelectedContextId}
        filteredContexts={contextActive.filteredContexts}
        isActive={contextActive.isActive}
        linkedLanguageCount={contextActive.linkedLanguageCount}
        listContexts={contextActive.listContexts}
        nameLanguage={contextActive.nameLanguage}
        primaryContext={contextActive.primaryContext}
        setIsActive={contextActive.setIsActive}
        setNameLanguage={contextActive.setNameLanguage}
        setSelectedContextId={contextActive.setSelectedContextId}
        totalChunks={contextActive.totalChunks}
      />
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl py-2 sm:py-4 xl:max-w-full">
      {renderContent()}
    </main>
  )
}
