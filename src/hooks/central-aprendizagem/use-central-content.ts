import { useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import useCloudChunks from '../chunks/use-cloud-chunks'
import useDashboard from '../dashboard/use-dashboard'

interface UseCentralContentProps {
  userSlug: string
}

export default function useCentralContent({
  userSlug,
}: UseCentralContentProps) {
  const searchParams = useSearchParams()
  const queryClient = useQueryClient()
  const autoGenerateRequested = searchParams.get('autogenerate') === '1'

  const dashboard = useDashboard(userSlug)
  const userContextSlug = dashboard.selectedContext?.slug ?? ''
  const languageId = dashboard.selectedContext?.language.id ?? ''

  const chunks = useCloudChunks({ userContextSlug })

  const [hasGeneratedDailyChunks, setHasGeneratedDailyChunks] = useState(false)

  return {
    searchParams,
    queryClient,
    autoGenerateRequested,
    dashboard,
    chunks,
    hasGeneratedDailyChunks,
    setHasGeneratedDailyChunks,
  }
}
