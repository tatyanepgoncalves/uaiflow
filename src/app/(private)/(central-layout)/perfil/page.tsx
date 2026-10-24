import HeaderProfile from '@/components/private/perfil/header-profile/header-profile'
import TabsOptions from '@/components/private/perfil/tabs-options'
import UserSection from '@/components/private/perfil/user-profile/user-section'
import { getUser } from '@/services/auth-service'

export default async function Perfil() {
  const user = await getUser()

  return (
    <section className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-6 max-2xl:max-w-7xl">
        <HeaderProfile createdAt={user?.createdAt ?? ''} />

        <UserSection user={user} />

        <TabsOptions />
      </div>
    </section>
  )
}
