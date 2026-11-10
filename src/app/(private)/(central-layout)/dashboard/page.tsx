import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'
import { redirect } from 'next/navigation'

export default async function Dashboard() {
  let user = null
  
  try {
    user = await getUser()
  } catch (error) {
    console.error('Erro ao buscar informações do usuário:', error)
  }

  if (!user || !user.id) {
    redirect('/')
  }

  const userId = user.id
  const userName = user.name ?? 'aprendiz'
  return (
    <DashboardContent userId={userId} userName={userName} />
  )
}
