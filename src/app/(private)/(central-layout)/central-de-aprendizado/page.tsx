import CentralContent from '@/components/private/central-de-aprendizado/central-content'
import { getUser } from '@/services/auth-service'

export default async function CentralDeAprendizado() {
  const user = await getUser()
  const userId = user?.id || ''

  return <CentralContent userId={userId} />
}
