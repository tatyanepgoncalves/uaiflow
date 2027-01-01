import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import PerfilContent from '@/components/private/perfil/perfil-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Perfil | UAIFlow',
  description:
    'Página de visualização e edição do perfil do usuário no UAIFlow',
}

export default async function Perfil() {
  const user = await getUser()

  if (!user) {
    return redirect('/')
  }

  return <PerfilContent user={user} />
}
