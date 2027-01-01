import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import ContentAcervo from '@/components/private/acervo/content-acervo'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Acervo | UAIFlow',
  description: 'Listagem das expressões adicionados no UAIFlow',
}

export default async function Acervo() {
  const user = await getUser()
  const userSlug = user?.slug || ''

  if (!(user && userSlug)) {
    redirect('/')
  }

  return <ContentAcervo userSlug={userSlug} />
}
