import AcervoContent from '@/components/private/acervo/acervo-content'
import { getUser } from '@/services/auth-service'

export default async function MeuAcervo() {
  const user = await getUser()
  const userId = user?.id || ''

  return <AcervoContent userId={userId} />
}
