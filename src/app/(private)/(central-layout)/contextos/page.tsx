import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export default async function Contextos() {
  const user = await getUser()
  const userSlug = user?.slug ?? ''

  return <ContextosSection userSlug={userSlug} />
}
