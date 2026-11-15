'use client'

import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import useDashboard from '../dashboard/hooks/use-dashboard'
import AcervoHeader from './acervo-header/acervo-header'
import ListChunks from './chunks/list-chunks/list-chunks'
import AcervoError from './states/acervo-error'
import AcervoLoading from './states/acervo-loading'

interface AcervoContentProps {
  userId: string
}

export default function AcervoContent({ userId }: AcervoContentProps) {
  const { selectedContext } = useDashboard(userId)
  const userContextSlug = selectedContext?.slug || ''
  const userContextId = selectedContext?.id || ''
  const { isErrorUserContext, isLoadingUserContext, userContext } =
    useUserContextDetails(userContextSlug)

  if (isLoadingUserContext || !selectedContext?.slug) {
    return null
  }
  
  console.log('Selecionado: ', selectedContext)
  console.log('SLUG: ', userContextSlug)
  console.log('Chunks: ', userContext?.chunks)

  return (
    <section className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-4 max-2xl:max-w-7xl">
        <AcervoHeader
          languageId={selectedContext?.language.id || ''}
          languageName={selectedContext?.language.name || ''}
          totalChunks={selectedContext?.language.totalChunks ?? 0}
          totalSentences={selectedContext?.language.totalSentences ?? 0}
          userContextId={userContextId}
        />

        {isErrorUserContext ? <AcervoError /> : null}
        {isLoadingUserContext ? <AcervoLoading /> : null}

        {!isErrorUserContext || (!isLoadingUserContext && userContext) ? (
          <ListChunks userContextId={userContextId} />
        ) : null}
      </div>
    </section>
  )
}
