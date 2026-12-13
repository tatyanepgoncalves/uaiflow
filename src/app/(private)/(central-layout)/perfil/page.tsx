import { redirect } from 'next/navigation'
import PerfilContent from '@/components/private/perfil/perfil-content'
import { getUser } from '@/services/auth-service'

export default async function Perfil() {
  const user = await getUser()

  if (!user) {
    return redirect('/')
  }

  return <PerfilContent user={user} />
}
