import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import LanguageAdminContent from '@/components/private/admin/idiomas/language-admin-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Idiomas & Sotaques | UAIFlow',
  description:
    'Página de adição de idiomas e sotaques pelo ADMIN que são disponíveis para aprendizado para os MEMBROS.',
}

export default async function Idiomas() {
  const user = await getUser()

  if (!user) {
    redirect('/')
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 py-6 sm:px-6 lg:px-8">
      <LanguageAdminContent />
    </main>
  )
}
