import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import DashboardContent from '@/components/private/dashboard/dashboard-content'
import { getUser } from '@/services/auth-service'

export const metadata: Metadata = {
  title: 'Dashboard | UAIFlow',
  description: 'Painel de controle do UAIFlow',
}

export default async function Dashboard() {
  const user = await getUser()

  const userSlug = user?.slug || ''
  const userName = user?.name || 'aprendiz'

  if (!user) {
    redirect('/')
  }

  return <DashboardContent userName={userName} userSlug={userSlug} />
}
