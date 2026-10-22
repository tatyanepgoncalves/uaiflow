import ContextosHeader from '@/components/private/contextos-ativo/contextos-header'
import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export default async function Contextos() {
  const user = await getUser()
  const userId = user?.id ?? ''

  return (
    <div className="flex w-full items-center justify-center p-4 sm:px-6">
      <div className="w-full space-y-4 max-[1600px]:max-w-400">
        <ContextosHeader />

        <ContextosSection userId={userId} />
      </div>
    </div>
  )
}
