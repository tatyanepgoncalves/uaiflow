import MetasDesafiosContent from '@/components/private/metas-desafios/metas-desafios-content'
import { getUser } from '@/services/auth-service'

export default async function MetasDesafios() {
  const user = await getUser()
  const userId = user?.id || ''

  return <MetasDesafiosContent userId={userId} />
}
