import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export default async function Dashboard() {
  const user = await getUser()
  const userId = user?.id || ''

  return (
    <DashboardContent userId={userId} userName={user?.name ?? 'aprendiz'} />
  )
}
