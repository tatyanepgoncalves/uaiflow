'use client'

import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useDashboard from '@/hooks/dashboard/use-dashboard'
import AcervoHeader from './acervo-header/acervo-header'
import Chunks from './chunks/list-chunks/chunks'

interface ContentAcervoProps {
  userSlug: string
}

export default function ContentAcervo({ userSlug }: ContentAcervoProps) {
  const { isErrorUserContexts, isLoadingUserContexts, selectedContext } =
    useDashboard(userSlug)

  function renderContent() {
    if (isLoadingUserContexts) {
      return <LoadingPage text="Carregando seu acervo de aprendizagem..." />
    }
    if (isErrorUserContexts) {
      return <ErrorPage text="Não foi possível carregar seu acervo." />
    }
    if (!selectedContext) {
      return (
        <ParamsError
          description="Entre novamente para ver seus contextos."
          heading="Não foi possível identificar sua sessão."
        />
      )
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
    <div className="mx-auto w-full max-w-7xl space-y-6 py-2 sm:space-y-8 sm:py-4 xl:max-w-full">
      {renderContent()}
    </div>
  )
}
