'use client'

import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useDashboard from '../dashboard/hooks/use-dashboard'
import AcervoHeader from './acervo-header/acervo-header'
import Chunks from './chunks/list-chunks/chunks'
import AcervoError from './states/acervo-error'
import AcervoLoading from './states/acervo-loading'

interface ContentAcervoProps {
  userSlug: string
}

export default function ContentAcervo({ userSlug }: ContentAcervoProps) {
  const { selectedContext } = useDashboard(userSlug)
  const userContextSlug = selectedContext?.slug || ''
  const userContextId = selectedContext?.id || ''

  const { isErrorUserContext, isLoadingUserContext, userContext } =
    useUserContextDetails(userContextSlug)

  function renderContent() {
    if (isLoadingUserContext && !userContext && !isErrorUserContext) {
      return <AcervoLoading />
    }

    if (isErrorUserContext && !userContext && !isLoadingUserContext) {
      return <AcervoError />
    }

    if (!(isLoadingUserContext || isErrorUserContext) && userContext) {
      return (
        <>
          <AcervoHeader
            languageId={userContext?.language?.id || ''}
            languageName={userContext?.language?.name || ''}
            totalChunks={selectedContext?.language.totalChunks ?? 0}
            totalSentences={selectedContext?.language.totalSentences ?? 0}
            userContextId={userContextId}
          />
          <Chunks userContextSlug={userContextSlug} />
        </>
      )
    }
  }

  return (
    <main className="flex min-h-[70dvh] w-full flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      {renderContent()}
    </main>
  )
}
