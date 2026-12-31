import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import ChunkPracticeContent from '@/components/private/central-frase/chunk-practice-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Central de Aprendizagem | UAIFlow',
  description: 'Página de prática de chunks no UAIFlow',
}

export default async function ChunkPracticePage() {
  const user = await getUser()

  if (!user) {
    redirect('/')
  }

  return <ChunkPracticeContent />
}
