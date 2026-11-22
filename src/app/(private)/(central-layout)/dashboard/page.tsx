import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export default async function Dashboard() {
  const user = await getUser()

  const userSlug = user?.slug || ''
  const userName = user?.name || 'aprendiz'

  return <DashboardContent  userSlug={userSlug} userName={userName} />
}
