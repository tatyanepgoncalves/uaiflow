import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export default async function Dashboard() {
  const user = await getUser()

  return (
    <DashboardContent
      userId={user?.id ?? ''}
      userName={user?.name ?? 'aprendiz'}
    />
  )
}
