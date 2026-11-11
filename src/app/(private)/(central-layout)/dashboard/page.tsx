import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export default async function Dashboard() {
  const user = await getUser()

  const userId = user?.id || ''
  const userName = user?.name || 'aprendiz'


  return (
    <DashboardContent userId={userId} userName={userName} />
  )
}
