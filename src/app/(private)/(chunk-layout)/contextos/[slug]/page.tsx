import ContextContent from '@/components/private/contexto-detail/context-content'
import { getUser } from '@/services/auth-service'

export default async function ContextosDetails() {
  const user = await getUser()

  const userSlug = user?.slug || ''

  return <ContextContent userSlug={userSlug} />
}
