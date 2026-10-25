import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'
import { getUserContext } from '@/services/user-context-service'

export default async function Dashboard() {
  const user = await getUser()
  const response = await getUserContext(user?.id ?? '')
  const userContexts = response.contexts

  return (
    <DashboardContent
      userContexts={userContexts}
      userId={user?.id ?? ''}
      userName={user?.name ?? 'aprendiz'}
    />
  )
}
