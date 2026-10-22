import ContextosHeader from '@/components/private/contextos-ativo/contextos-header'
import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export default async function Contextos() {
  const user = await getUser()
  const userId = user?.id ?? ''

  return (
    <div className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8">
      <div className="w-full space-y-6 max-2xl:max-w-7xl">
        <ContextosHeader />

        <ContextosSection userId={userId} />
      </div>
    </div>
  )
}
