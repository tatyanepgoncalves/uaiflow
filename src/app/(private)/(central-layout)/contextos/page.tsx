import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import ContextosSection from '@/components/private/contextos-ativo/contextos-section'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Contextos de Aprendizado | UAIFlow',
  description:
    'Listagem dos contextos aprendizados criados pelo usuário no UAIFlow',
}

export default async function Contextos() {
  const user = await getUser()
  const userSlug = user?.slug ?? ''

  if (!user) {
    redirect('/')
  }

  return <ContextosSection userSlug={userSlug} />
}
