import ContextosHeader from '@/components/private/contextos-ativo/contextos-header'
import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export default async function Contextos() {
  const user = await getUser()
  const userId = user?.id ?? ''

  return (
    <div className="flex w-full items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="w-full max-w-400 space-y-6">
        <ContextosHeader />

        <ContextosSection userId={userId} />
      </div>
    </div>
  )
}
