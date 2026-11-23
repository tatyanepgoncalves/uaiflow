import ContextosHeader from '@/components/private/contextos-ativo/contextos-header'
import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export default async function Contextos() {
  const user = await getUser()
  const userId = user?.id ?? ''
  const userSlug = user?.slug ?? ''

  return (
    <div 
      // className="flex w-full items-center justify-center px-4 py-6 sm:px-6 md:px-8"
    >
        <ContextosSection userSlug={userSlug} userId={userId} />
    </div>
  )
}