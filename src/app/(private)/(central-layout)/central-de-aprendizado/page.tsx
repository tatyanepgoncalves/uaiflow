import CentralContent from '@/components/private/central-de-aprendizado/central-content'
import { getUser } from '@/services/auth-service'

export default async function CentralDeAprendizado() {
  const user = await getUser()
  const userSlug = user?.slug || ''

  return <CentralContent userSlug={userSlug} />
}
