'use client'

import useDashboard from '../dashboard/hooks/use-dashboard'
import AcervoHeader from './acervo-header/acervo-header'
import Chunks from './chunks/list-chunks/chunks'
import AcervoError from './states/acervo-error'
import AcervoLoading from './states/acervo-loading'
import AcervoNoContext from './states/acervo-no-context'

interface ContentAcervoProps {
  userSlug: string
}

export default function ContentAcervo({ userSlug }: ContentAcervoProps) {
  const { isErrorUserContexts, isLoadingUserContexts, selectedContext } =
    useDashboard(userSlug)

  function renderContent() {
    if (isLoadingUserContexts) {
      return <AcervoLoading />
    }
    if (isErrorUserContexts) {
      return <AcervoError />
    }
    if (!selectedContext) {
      return <AcervoNoContext />
    }

    const { language } = selectedContext

    return (
      <>
        <AcervoHeader
          languageName={language.name}
          totalChunks={language.totalChunks}
          totalSentences={language.totalSentences}
        />
        <Chunks
          languageId={selectedContext.language.id}
          userContextSlug={selectedContext.slug}
        />
      </>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 p-4 sm:px-6 lg:max-w-full lg:px-8 lg:py-8">
      {renderContent()}
    </main>
  )
}
