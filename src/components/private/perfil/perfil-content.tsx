'use client'

import ErrorPage from '@/components/estado/error-page'
import LoadingPage from '@/components/estado/loading-page'
import ParamsError from '@/components/estado/params-error'
import useDashboard from '@/hooks/dashboard/use-dashboard'
import type { User } from '@/types/user'
import HeaderProfile from './header-profile/header-profile'
import TabsOptions from './tabs-options'
import UserSection from './user-profile/user-section'

interface PerfilContentProps {
  user: User
}

export default function PerfilContent({ user }: PerfilContentProps) {
  const perfilInfo = useDashboard(user.slug)
  const memberSince = user.createdAt || ''
  const context = perfilInfo.selectedContext

  console.log('Perfil Content: ', perfilInfo.selectedContext)

  function renderContent() {
    if (!user.slug) {
      return (
        <ParamsError
          description="Não foi encontrado um usuário com o slug informado."
          heading="Slug não encontrado."
        />
      )
    }

    if (perfilInfo.isLoadingUserContexts || !context) {
      return <LoadingPage text="Carregando perfil do usuário..." />
    }

    if (perfilInfo.isErrorUserContexts) {
      return <ErrorPage text="Error ao carregar perfil de usuário" />
    }

    return (
      <>
        <HeaderProfile createdAt={memberSince} />

        <UserSection context={context} user={user} />

        <TabsOptions user={user} />
      </>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl py-2 sm:py-4 xl:max-w-full">
      {renderContent()}
    </main>
  )
}
