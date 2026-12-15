import { redirect } from 'next/navigation'
import ChunkContent from '@/components/private/acervo/chunk-detail/chunk-content'
import { getUser } from '@/services/auth-service'

export default async function ChunkDetail() {
  const user = await getUser()

  const userId = user?.id || ''

  if (!userId) {
    redirect('/')
  }

  return <ChunkContent userId={userId} />
}
