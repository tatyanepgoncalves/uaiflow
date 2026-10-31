'use client'

import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useDashboard from '../dashboard/hooks/use-dashboard'
import AcervoHeader from './acervo-header/acervo-header'
import AcervoError from './states/acervo-error'
import AcervoLoading from './states/acervo-loading'

interface AcervoContentProps {
  userId: string
}

export default function AcervoContent({ userId }: AcervoContentProps) {
  const { selectedContext } = useDashboard(userId)
  const {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  } = useUserContextDetails(selectedContext?.id || '')

  console.log('Contexto selecionado:', selectedContext)

  return (
    <section className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-6 max-2xl:max-w-7xl">
        <AcervoHeader
          languageId={selectedContext?.language.id || ''}
          languageName={selectedContext?.language.name || ''}
          totalChunks={selectedContext?.language.totalChunks ?? 0}
          totalSentences={selectedContext?.language.totalSentences ?? 0}
          userContextId={selectedContext?.id || ''}
        />

        {isErrorUserContext ? <AcervoError /> : null}
        {isLoadingUserContext ? <AcervoLoading /> : null}

        {/* <AcervoItem key={userContext.id} userContext={userContext} /> */}
        {!isErrorUserContext || (!isLoadingUserContext && userContext) ? (
          <div className="space-y-6">OI</div>
        ) : null}
      </div>
    </section>
  )
}
