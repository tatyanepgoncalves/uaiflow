import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import ChunkContent from '@/components/private/acervo/chunk-detail/chunk-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Detalhes de Expressão | UAIFlow',
  description: 'Visualização e edição dos detalhes da expressão selecionada',
}

export default async function ChunkDetail() {
  const user = await getUser()

  const userId = user?.id || ''

  if (!userId) {
    redirect('/')
  }

  return <ChunkContent />
}
