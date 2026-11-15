import { useQuery } from '@tanstack/react-query'
import { getUserContextBySlugDetails } from '@/services/user-context-service'

export default function useUserContextDetails(slug: string) {
  const {
    data: userContext,
    isLoading: isLoadingUserContext,
    isError: isErrorUserContext,
    refetch: refetchUserContext,
  } = useQuery({
    enabled: !!slug,
    queryFn: () => getUserContextBySlugDetails(slug),
    queryKey: ['user-context', slug],
  })

  return {
    isErrorUserContext,
    isLoadingUserContext,
    refetchUserContext,
    userContext,
  }
}
