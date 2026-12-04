'use client'

import { useParams } from 'next/navigation'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import { cn } from '@/lib/utils'
import useContextosSection from '../contextos-ativo/hooks/use-contextos-section'
import ContextChunks from './context-chunks'
import { ContextBreadcrumb } from './header/context-breadcrumb'
import { ContextHero } from './header/context-hero'

interface ContextContentProps {
  userSlug: string
}

export default function ContextContent({ userSlug }: ContextContentProps) {
  const { slug } = useParams<{ slug: string }>()
  const {
    isLoadingUserContext,
    userContext,
    refetchUserContext,
    slug: userContextSlug,
    isErrorUserContext,
  } = useUserContextDetails(slug)
  const { isActive } = useContextosSection({ userSlug })

  function renderContext() {
    // Quando slug não carregar
    if (!userContextSlug) {
      return (
        <ParamsError
          onRetry={refetchUserContext}
          text={`Tente novamente para ver as informações do contexto ${userContext?.title}.`}
          title="Parâmetro do contexto não encontrado"
        />
      )
    }
    // Carregando...
    if (isLoadingUserContext) {
      return <LoadingPage text={'Carregando informações do contexto...'} />
    }

    // Error
    if (isErrorUserContext) {
      return (
        <ErrorPage
          onRetry={refetchUserContext}
          text={`Erro ao carregar informações do contexto: ${userContext?.title}`}
        />
      )
    }

    console.log('User Context:', userContext)

    if (userContext) {
      return (
        <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:space-y-8 lg:px-8 2xl:max-w-full">
          <ContextBreadcrumb
            context={userContext}
            isActive={isActive}
            title={userContext.title}
          />
          <ContextHero context={userContext} />

          <ContextChunks
            chunksByToday={userContext.language.totalChunksToReview}
            userContextSlug={userContextSlug}
          />
        </main>
      )
    }
  }

  return (
    <div
      className={cn(
        'flex min-h-[70dvh] w-full flex-col px-4 py-6 sm:px-6 lg:px-8',
        userContext ? '' : 'items-center justify-center'
      )}
    >
      {renderContext()}
    </div>
  )
}
