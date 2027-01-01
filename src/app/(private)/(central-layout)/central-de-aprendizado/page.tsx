import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import CentralContent from '@/components/private/central-de-aprendizado/central-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Central de Aprendizado | UAIFlow',
  description: 'Nuvem de expressões de aprendizado diário.',
}

export default async function CentralDeAprendizado() {
  const user = await getUser()
  const userSlug = user?.slug || ''

  if (!user) {
    redirect('/')
  }

  return <CentralContent userSlug={userSlug} />
}
