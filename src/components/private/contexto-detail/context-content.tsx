'use client'

import { useParams } from 'next/navigation'
import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useUserContextDetails from '@/hooks/contexts/use-user-context-details'
import { cn } from '@/lib/utils'
import useContextosSection from '../contextos-ativo/hooks/use-contextos-section'
import ContextoDetailHeader from './contexto-detail-header'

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

    if (userContext) {
      return (
        <section>
          <ContextoDetailHeader contexto={userContext} isActive={isActive} />
          <div>Main</div>
        </section>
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
